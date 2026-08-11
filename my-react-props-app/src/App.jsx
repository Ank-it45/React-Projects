import Student from "./Student"
function App()
{
  return(
    <>
      <Student name="Sponge" age={30} isStudent={true}/>
      <Student name="Maxx" age={20} isStudent={false}/>
      <Student name="Jason" age={10} isStudent={false}/>
      <Student name="John" age={16} isStudent={true}/>
      <Student name="Malik"/>
    </>
  );
}

export default App
