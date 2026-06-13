import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import DeviceAttLib "../lib/device-attendance";
import DeviceAttTypes "../types/device-attendance";
import DeviceConfigTypes "../types/device-config";
import Time "mo:core/Time";

/// Device Attendance mixin — Face, RFID, ESSL Biometric, QR IN/OUT tracking
/// for both students and staff (payroll).
/// State slices injected: deviceAttendance, nextDeviceAttId, staffAttendance,
/// nextStaffAttId, deviceSettings, activeSessionIdRef, deviceConfigs.
mixin (
  deviceAttendance   : Map.Map<Nat, DeviceAttTypes.DeviceAttendanceRecord>,
  nextDeviceAttId    : { var value : Nat },
  staffAttendance    : Map.Map<Nat, DeviceAttTypes.StaffAttendanceRecord>,
  nextStaffAttId     : { var value : Nat },
  deviceSettings     : DeviceAttTypes.DeviceSettings,
  activeSessionIdRef : { var value : Text },
  deviceConfigs      : Map.Map<Text, DeviceConfigTypes.DeviceConfig>
) {

  // ── Device Settings ──────────────────────────────────────────────────────

  /// Return the currently active device settings.
  public query func getDeviceSettings() : async { activeDeviceId : Text; backgroundAttendanceEnabled : Bool } {
    { activeDeviceId = deviceSettings.activeDeviceId;
      backgroundAttendanceEnabled = deviceSettings.backgroundAttendanceEnabled }
  };

  /// Persist the selected device. The selection survives canister upgrades.
  public shared func setActiveDevice(deviceId : Text) : async () {
    deviceSettings.activeDeviceId := deviceId;
  };

  /// Toggle background attendance mode.
  public shared func setBackgroundAttendance(enabled : Bool) : async () {
    deviceSettings.backgroundAttendanceEnabled := enabled;
  };

  // ── Per-device settings (save/get by deviceType) ─────────────────────────

  /// Save or update per-device connection settings.
  /// deviceType: "rfid" | "essl" | "qr" | "face"
  public shared func saveDeviceSettings(
    deviceType : Text,
    ip         : Text,
    port       : Text,
    deviceId   : Text,
    enabled    : Bool,
  ) : async () {
    let portNat : ?Nat = if (port == "") null else {
      var n : Nat = 0;
      var ok = true;
      for (c in port.chars()) {
        let d = Nat32.toNat(Char.toNat32(c)) - 48;
        if (d > 9) { ok := false } else { n := n * 10 + d };
      };
      if (ok) ?n else null
    };
    let dc : DeviceConfigTypes.DeviceConfig = {
      deviceType;
      ipAddress = if (ip == "") null else ?ip;
      port      = portNat;
      deviceId  = if (deviceId == "") null else ?deviceId;
      usbPort   = if (enabled) ?"enabled" else ?"disabled";
      updatedAt = Time.now();
    };
    deviceConfigs.add(deviceType, dc);
  };

  /// Return settings for all 4 device types (rfid, essl, qr, face).
  /// Missing types return default empty values.
  public query func getDeviceSettingsAll() : async [{ deviceType : Text; ip : Text; port : Text; deviceId : Text; enabled : Bool }] {
    let allTypes = ["rfid", "essl", "qr", "face"];
    let result = List.empty<{ deviceType : Text; ip : Text; port : Text; deviceId : Text; enabled : Bool }>();
    for (dt in allTypes.vals()) {
      switch (deviceConfigs.get(dt)) {
        case (?dc) {
          result.add({
            deviceType = dt;
            ip         = switch (dc.ipAddress) { case (?v) v; case null "" };
            port       = switch (dc.port)      { case (?v) v.toText(); case null "" };
            deviceId   = switch (dc.deviceId)  { case (?v) v; case null "" };
            enabled    = switch (dc.usbPort)   { case (?"enabled") true; case _ false };
          });
        };
        case null {
          result.add({ deviceType = dt; ip = ""; port = ""; deviceId = ""; enabled = false });
        };
      };
    };
    result.toArray()
  };

  // ── QR Attendance ─────────────────────────────────────────────────────────

  /// Mark attendance from a QR code scan. Returns the new record id.
  /// Automatically stamps the current active session on the record.
  public shared func markAttendanceFromQR(
    admNo : Text,
    timestamp : Int,
    date : Text,
    studentId : Nat,
    studentName : Text,
    classLevel : DeviceAttTypes.ClassLevel,
    section : Text
  ) : async Nat {
    DeviceAttLib.markAttendanceFromQRWithSession(
      deviceAttendance, nextDeviceAttId,
      admNo, timestamp, date, studentId, studentName, classLevel, section,
      activeSessionIdRef.value
    )
  };

  // ── Student device attendance ─────────────────────────────────────────────

  /// Record a student device attendance entry and return the new record id.
  /// The active session is automatically stamped onto the record.
  public shared func recordDeviceAttendance(
    rec : DeviceAttTypes.DeviceAttendanceRecord
  ) : async Nat {
    DeviceAttLib.recordWithSession(deviceAttendance, nextDeviceAttId, rec, activeSessionIdRef.value)
  };

  /// Update the out-time for a student record. Returns true if found.
  public shared func markDeviceOut(recordId : Nat, outTime : Text) : async Bool {
    DeviceAttLib.markOut(deviceAttendance, recordId, outTime)
  };

  /// Get all student device attendance records for a given date (current session only).
  /// Legacy records with empty sessionId are included for backward compat.
  public query func getDeviceAttendanceByDate(
    date : Text
  ) : async [DeviceAttTypes.DeviceAttendanceRecord] {
    DeviceAttLib.getByDateAndSession(deviceAttendance, date, activeSessionIdRef.value)
  };

  /// Get all student device attendance records for a given student id.
  public query func getDeviceAttendanceByStudent(
    studentId : Nat
  ) : async [DeviceAttTypes.DeviceAttendanceRecord] {
    DeviceAttLib.getByStudent(deviceAttendance, studentId)
  };

  /// Get student records filtered by date and device type tag
  /// ("Face", "RFID", "ESSLBiometric", "QR").
  public query func getDeviceAttendanceByDateAndType(
    date : Text,
    deviceType : Text
  ) : async [DeviceAttTypes.DeviceAttendanceRecord] {
    DeviceAttLib.getByDateAndType(deviceAttendance, date, deviceType)
  };

  // ── Staff device attendance ───────────────────────────────────────────────

  /// Record a staff attendance IN entry. Returns the new record id.
  public shared func recordStaffAttendance(
    staffId : Text,
    staffName : Text,
    date : Text,
    month : Nat,
    year : Nat,
    deviceType : Text,
    inTime : Text
  ) : async Nat {
    let devType : DeviceAttTypes.AttendanceDevice = switch (deviceType) {
      case "RFID"          #RFID;
      case "ESSLBiometric" #ESSLBiometric;
      case "QR"            #QR;
      case _               #Face;
    };
    DeviceAttLib.recordStaff(
      staffAttendance, nextStaffAttId,
      staffId, staffName, date, month, year, devType, inTime
    )
  };

  /// Update the out-time for a staff attendance record. Returns true if found.
  public shared func markStaffAttendanceOut(recordId : Nat, outTime : Text) : async Bool {
    DeviceAttLib.markStaffOut(staffAttendance, recordId, outTime)
  };

  /// Get all staff attendance records for a given date.
  public query func getStaffAttendanceByDate(
    date : Text
  ) : async [DeviceAttTypes.StaffAttendanceRecord] {
    DeviceAttLib.getStaffByDate(staffAttendance, date)
  };

  /// Get all staff attendance records for a given staff member.
  public query func getStaffAttendanceByStaff(
    staffId : Text
  ) : async [DeviceAttTypes.StaffAttendanceRecord] {
    DeviceAttLib.getByStaff(staffAttendance, staffId)
  };

  /// Get staff records filtered by date and device type tag.
  public query func getStaffAttendanceByDateAndType(
    date : Text,
    deviceType : Text
  ) : async [DeviceAttTypes.StaffAttendanceRecord] {
    DeviceAttLib.getStaffByDateAndType(staffAttendance, date, deviceType)
  };

  /// Get staff attendance records for a specific month and year.
  public query func getStaffAttendanceByMonth(
    staffId : Text,
    month : Nat,
    year : Nat
  ) : async [DeviceAttTypes.StaffAttendanceRecord] {
    DeviceAttLib.getByStaffAndMonth(staffAttendance, staffId, month, year)
  };

  /// Get all staff attendance records for a given month and year (all staff members).
  public query func getAllStaffAttendanceByMonth(
    month : Nat,
    year  : Nat
  ) : async [DeviceAttTypes.StaffAttendanceRecord] {
    DeviceAttLib.getAllStaffByMonth(staffAttendance, month, year)
  };

  /// Update inTime and/or outTime for a staff attendance record.
  /// Pass null to leave a field unchanged. Returns true if record found.
  public shared func updateStaffAttendanceRecord(
    recordId : Nat,
    inTime   : ?Text,
    outTime  : ?Text
  ) : async Bool {
    DeviceAttLib.updateStaffRecord(staffAttendance, recordId, inTime, outTime)
  };

  /// Calculate payroll for a staff member from attendance records.
  /// staffSalary — pass the staff's current monthly salary.
  /// workingDays — total working days in the month.
  public query func getPayrollCalculation(
    staffId : Text,
    staffName : Text,
    staffSalary : Nat,
    month : Nat,
    year : Nat,
    workingDays : Nat
  ) : async DeviceAttTypes.PayrollCalculation {
    DeviceAttLib.calculatePayroll(
      staffAttendance, staffId, staffName, staffSalary,
      month, year, workingDays
    )
  };

};
