const express = require('express');
const app = express();
let data = [];
//app.post();-to insert the data
//app.get(); -to fetch the data
//app.put(); -to update the data
//app.delete(); -to delete the data
//app.listen(); -to start the server
app.use(express.json());    //Middleware -to convert all request to plain JSON
app.post('/insert', insertdata);
app.get('/getAllStudents', (req, res) => {
    console.log('[INFO]Entered into Get All Students');
    res.send(data);
});
app.get('/getStudentsByroll_no', getStudentsByroll_no);
app.delete('/deleteStudent', deleteStudent);
function getStudentsByroll_no(req,res){
    console.log('[INFO]Entered into Get Student By Roll No');
    const roll_no=req.body.roll_no;
    const Student=data.find(Student=>Student.roll_no===roll_no);
    if(Student){
        console.log('[SUCCESS]Student Found');
        res.status(200).send(Student);
    }
    else{
        console.log('[ERROR]Student Not Found');
        res.status(404).send('Student Not Found');
    }
}
function insertdata(req, res) {
    console.log('[INFO]Enter into Inserted Data')
    let isDuplicate = checkIfDataIsPresent(req.body.roll_no);
    if (!isDuplicate) {
        console.log('[INFO]No Duplicated Found')
        data.push(req.body);
        console.log(data);
        console.log('[SUCCESS]Data Inserted Successfully');
        res.send('Data Inserted');
    }
    else {
        console.log('[INFO] Duplicate Record Found');
        res.send("Record Already Exists");
    }
};
function checkIfDataIsPresent(roll_no) {
    for (let i of data) {
        if (i.roll_no === roll_no) {
            return true;
        }
    }
    return false;
}
function deleteStudent(req,res){
    let roll_no=req.body.roll_no;
    let index=data.findIndex(s=>s.roll_no===roll_no);
    if(index!==-1){
        data.splice(index,1);
        res.send('Student Deleted');
    }
    else{
        res.status(404).send('Student Not Found');
    }
}
app.listen(3000);