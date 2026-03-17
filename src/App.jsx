
function App(){
  const name="김민서"
  const age="23"
  const major="컴퓨터소프트웨어공학과"
  return (
    <div style={{border:"10px solid gray", padding:"10px", width:"500px"}}>
      <h1>이름: {name}</h1>
      <p style={{color:"lightblue",fontSize:"24px"}}>나이: {age}</p>
      <p style={{color:"lightblue"}}>전공: {major}</p>
      <div style={{border:"5px solid", padding:"10px", width:"400px"}}>
      <h4 style={{margin:"20px" }}>좋아하는 것</h4>
      <ul> 
        <li>누워있기 </li>
        <li>ott 보기 </li>
        <li>레고 </li>
      </ul>
      </div>
    </div>

  )

}
export default App