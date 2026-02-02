import './App.css'

function App() {

  let name: string = "Mark Aaron Alyster P. Pesimo"
      let title1: string = "Personal Information"
      let Age: number = 19
      let date_of_birth = "April 24, 2006"
      let place_of_birth: string = "Ilagan, Isabela" 
      let Gender: string = "Male"
      let baguio_address: string = "Maria basa St. Baguio City" 
      let contact_number: string = "09671288007"

  return (
    <>
      <h1>{name}</h1>
      <hr>
      <h1>{title1}</h1>
      </hr>
      <table>
        <tr>
          <td>Age:</td>
          <td>{Age}</td>
        </tr>
        <tr>
          <td>Gender:</td>
          <td>{Gender}</td>
        </tr>
        <tr>
          <td>Date of birth:</td>
          <td>{date_of_birth}</td>
        </tr>
        <tr>
          <td>Place of Birth:</td>
          <td>{place_of_birth}</td>
        </tr>
        <tr>
          <td>Adress:</td>
          <td>{baguio_address}</td>
        </tr>
        <tr>
          <td>Contact number:</td>
          <td>{contact_number }</td>
        </tr>
      </table>
    </>
  )
}

export default App
