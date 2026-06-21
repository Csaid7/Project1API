const validateMember =(body) =>{
    if (!body) return 'Request body is required'
    if (!body.name) return 'Name is required'
    if (!body.email) return 'Email is required'
    if (!body.major) return ' Major is required'
    //return null if something goes wrong
    return null

};
module.exports = {validateMember}