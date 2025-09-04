//mongoose load from library
const mongoose=require('mongoose');
//let us connect mongodb
mongoose.connect("mongodb://localhost:27017/project")

.then(async()=>{
    const Student =mongoose.model("Student",{name:String,age:Number,city:String},"student");
    
    //insert
    await Student.create({name:"Manoj",age:22,city:"Coimbatore"});
    await Student.create({name:"Rahul",age:25,city:"Chennai"});
    await Student.create({name:"Priya",age:19,city:"Coimbatore"});
    await Student.create({name:"Karthik",age:28,city:"Bangalore"});
    await Student.create({name:"Divya",age:21,city:"Coimbatore"});
    await Student.create({name:"Sneha",age:18,city:"Chennai"});
    console.log("Students added")

    //Read
    const allstudent=await Student.find();
    console.log("All Student :",allstudent);

    const stu=await Student.find({city:"Coimbatore"});
    console.log("print the students live in coimbatore",stu);

    const s=await Student.find({age:{$gte:21}});
    console.log("print age is greater than and equals to 21",s);

    const stud=await Student.find().sort({age:1});
    console.log("age in ascending order",stud);

    // update
    const up =await Student.updateOne({name:"Karthik"},{city:"Hyderabad"});
    console.log("city updated",up);

    const less=await Student.find({age:{$lt:20}});
    console.log("less than",less);

    const newlist =await Student.find();
    console.log("New List",newlist);
    
    await mongoose.disconnect();

})
.catch(err => console.error(err));
