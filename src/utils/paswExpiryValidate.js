const paswExpiryValidate=(user)=>{
   
  if (!user) return false;

  const created = new Date(user.created_dt);
  const modified = user.modified_dt ? new Date(user.modified_dt) : null;
  const now = new Date();
  const referenceDate = modified || created;

  const diffDays = Math.floor((now - referenceDate) / (1000 * 60 * 60 * 24));

  return diffDays > 30;
  }

  export default paswExpiryValidate