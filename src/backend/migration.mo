import Map "mo:core/Map";

module {
  // ── Old types (copied from .old/src/backend/main.mo) ──────────────────────

  public type OldExamScheduleEntry = {
    subjectId : Text;
    date : Text;
    startTime : Text;
    endTime : Text;
    room : ?Text;
    invigilatorId : ?Text;
  };

  public type OldExamTimetable = {
    id : Text;
    examName : Text;
    session : Text;
    classLevel : {
      #PlayWay; #LKG; #UKG;
      #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
      #Class7; #Class8; #Class9; #Class10; #Class11; #Class12;
    };
    schedule : [OldExamScheduleEntry];
  };

  public type OldMCQQuestion = {
    id : Text;
    question : Text;
    options : [Text];
    correctOption : Nat;
    marks : Nat;
  };

  public type OldOnlineExam = {
    id : Text;
    title : Text;
    classLevel : {
      #PlayWay; #LKG; #UKG;
      #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
      #Class7; #Class8; #Class9; #Class10; #Class11; #Class12;
    };
    subjectId : ?Text;
    durationMinutes : Nat;
    questions : [OldMCQQuestion];
    startTime : ?Text;
    endTime : ?Text;
    createdBy : Text;
    isActive : Bool;
  };

  // ── New types (imported from current main.mo types) ───────────────────────

  public type NewExamScheduleEntry = {
    subjectId : Text;
    date : Text;
    startTime : Text;
    endTime : Text;
    room : ?Text;
    invigilatorId : ?Text;
  };

  public type NewExamTimetable = {
    id : Text;
    examName : Text;
    session : Text;
    classLevel : {
      #PlayWay; #LKG; #UKG;
      #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
      #Class7; #Class8; #Class9; #Class10; #Class11; #Class12;
    };
    schedule : [NewExamScheduleEntry];
    isPublished : Bool;
  };

  public type NewMCQQuestion = {
    id : Text;
    question : Text;
    options : [Text];
    correctOption : Nat;
    marks : Nat;
  };

  public type NewOnlineExam = {
    id : Text;
    title : Text;
    classLevel : {
      #PlayWay; #LKG; #UKG;
      #Class1; #Class2; #Class3; #Class4; #Class5; #Class6;
      #Class7; #Class8; #Class9; #Class10; #Class11; #Class12;
    };
    subjectId : ?Text;
    durationMinutes : Nat;
    questions : [NewMCQQuestion];
    startTime : ?Text;
    endTime : ?Text;
    scheduledAt : ?Text;
    createdBy : Text;
    isActive : Bool;
  };

  // ── Actor state shapes ────────────────────────────────────────────────────

  public type OldActor = {
    examTimetables : Map.Map<Text, OldExamTimetable>;
    onlineExams : Map.Map<Text, OldOnlineExam>;
  };

  public type NewActor = {
    examTimetables : Map.Map<Text, NewExamTimetable>;
    onlineExams : Map.Map<Text, NewOnlineExam>;
  };

  // ── Migration function ────────────────────────────────────────────────────

  public func run(old : OldActor) : NewActor {
    let migratedExamTimetables = old.examTimetables.map<Text, OldExamTimetable, NewExamTimetable>(
      func(_id, oldEt) {
        {
          oldEt with
          isPublished = false;
        }
      }
    );

    let migratedOnlineExams = old.onlineExams.map<Text, OldOnlineExam, NewOnlineExam>(
      func(_id, oldOe) {
        {
          oldOe with
          scheduledAt = null;
        }
      }
    );

    {
      examTimetables = migratedExamTimetables;
      onlineExams = migratedOnlineExams;
    }
  };
}
