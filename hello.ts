//string
let myName:string ="sahithi";
let myClg:string = "svecw";
let myProjectName:string="AI resume Builder";
console.log("I am "+myName+" from "+myClg);
//number
let myProjectTeam :number=10;
let myProjectExeTime:number=5.5;
//boolean
let isProjectCompleted:boolean =false;
let isProjectinDevelop :boolean =true;
//undefined-a variable declared but not given a value
let projectCompletionDate:(undefined|string)=undefined;
projectCompletionDate="30-12-26";
console.log("Project completion date: "+projectCompletionDate);
//any-can store any type of value (no type checking)
let storeAnything:any;
storeAnything="i am learning tyescript";
storeAnything=true;
console.log("store any thing: "+storeAnything);

//array
let myskills:string[]=["HTML","CSS","JAVASCRIPT"]
let skillProficiency:number[]=[8,7,6];
let myskillsAndProfi :(string|number)[]=["HTML","CSS",7,"JAVASCRIPT",6,8];
console.log("Myskills:"+myskills);
console.log("skill Profi:"+skillProficiency);
console.log("My skill and Proficiency:"+myskillsAndProfi)
//operation on array:
myskills.push("TYPESCRIPT");
skillProficiency.push(8);
myskillsAndProfi.pop();
console.log("After Modification -My skills:"+myskills);
console.log("After Modification - skillproficiency:"+skillProficiency);
console.log("After modification - myskillsAndProficency:"+myskillsAndProfi);

//tuple-fixed-length arrays with specific types at each position
let interviewDetails:[string,string,number][]=[
    ["dhan","sde-1",45],
    ["microsoft",'sde-1',50],
    ["google","sde-1",60]
];
console.log("interview Details: "+interviewDetails);
interviewDetails.map((interview)=>{
    console.log(interview);
    let [companyName,Role,interviewDuration]=interview;
    console.log("Company Name: "+companyName);
    console.log("Role: "+Role);
    console.log("interview Duration: "+interviewDuration+" mins");
})

//object-store data as key-value pairs
let projectDetails:{
    projectName:string,
    projectDescription:string,
    teamSize:number,
    isCompleted:boolean
}={
    projectName: "Ai Resume Builder",
    projectDescription:'An ai powered resume builder..',
    teamSize:10,
    isCompleted:true //optionl ayte ? pettali
};
console.log("project details: ",projectDetails);

//enums-is a way to define a fixed set of named constants or define a set of named constant values
//string num alsopresent
enum ProjectStatus{
    inProgress = "project is in progress",
    complete="Project is completed",
    onHold="project is On Hold"
}
console.log("what is the Project Status?")
console.log(ProjectStatus.inProgress)

//interface- define the structure (shape) of an object
//there are interfaces with optional properties
interface StudentsDetails{
    studentName:string,
    studentRollNo:number,
}
let a:StudentsDetails={studentName:"sahithi",studentRollNo:1}
interface ProjectDetailsInterface
{
    ProjectFullName:string,
    ProjectFulldescription:string,
    ProjectStack:string[],
    ProjectFeatures:string[]
}
console.log("Student Details: ",a);
let myProject:ProjectDetailsInterface={
    ProjectFullName:"ai resume builder",
    ProjectFulldescription:"an ai resume builder real ",
    ProjectStack:["Gemini AI","HTML","CSS","JAVASCRIPT","TYPESCRIPT","NODEJS"],
    ProjectFeatures:["resume Parsing","template Selection","real-time Collabration"]
}
console.log("my project: ",myProject);
console.log("my project tech stack: ",myProject.ProjectStack);

//functions-reusable blocks of code that perform a task
//function functioonName(para with datatype):output of datatype-should also mentioned
function addTwoNumbers(a:number,b:number):number{
    return a+b;
}
console.log("Addition of 2 and 3 is:"+addTwoNumbers(2,3));
function Intro(name:string,clz:string,studyingIn:number):void
{
    console.log("I am "+name+" from "+clz+" studying in "+studyingIn+" year.");
}
console.log(Intro("sahithi","svecw",4));

//try-catch-handles runtime errors safely without crashing the program
//try block – code that may fail
//catch block – handles the error
function Trail(raiseError:boolean):void{

    try{
        if (raiseError)
        {
            throw new Error("An error occured");
        }
        else{
            console.log("No Error");
        }
    }catch(ex){
        console.log('Error Caught:',ex);
    }
}
Trail(false);
Trail(true);
//console.log(Intro("sahithi","svecw",4));

