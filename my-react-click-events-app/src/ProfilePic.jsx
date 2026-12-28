function ProfilePic(){
  
    const imageURL='./src/assets/1782043769377.jpg';
    const handleClick = (e) => e.target.style.display="none";
    return(<img onClick={(e)=>handleClick(e)} src={imageURL}></img>)
}

export default ProfilePic