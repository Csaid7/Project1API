const fs = require('fs');
const FILE = './members.json'
// checks to see if member file exists by reading the FILE and return every member
function getAll(){
    if (fs.existsSync(FILE)){
        const FileReturn = fs.readFileSync(FILE,"utf8")
        const Freturn = JSON.parse(FileReturn)
        return Freturn
    }else{
        return []
    }

}
//return one member
function getById(id){
    const members = getAll();
    return members.find(m => m.id == id);

}
//save a member
function save(member){
    // get all the members
    const members = getAll()
    // add the new member to existing  member array
    members.push(member)
    // write back to the file
    // JSON.stringify convert JS array back to text so it can be saved (null,2) makes it readable with indentation
    fs.writeFileSync(FILE,JSON.stringify(members,null,2))

}
// update a member
function update(id,data){
    const members = getAll()
    const index = members.findIndex(m => m.id === id)
    if (index === -1) return null
    members[index] = {...members[index], ... data}
    fs.writeFileSync(FILE,JSON.stringify(members,null,2))
    return members[index]

}
// remove a member
function remove(id){
    const members = getAll()
    const filteredM = members.filter(m =>m.id !== id)
    fs.writeFileSync(FILE,JSON.stringify(filteredM,null,2))
}

module.exports = {getAll, getById, save, update, remove}