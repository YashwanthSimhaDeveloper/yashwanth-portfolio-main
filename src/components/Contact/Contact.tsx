import { Container } from "./styles";
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg"
import { Form } from "../Form/Form";


export function Contact(){

  return(
    <Container id="contact">
      <header>
        <h2>Contact</h2>
        <p>Ready to get started on your project? </p>
        <p>Contact me now for a Free consultation.</p>
      </header>
      <div className="contacts">
        <div>
        <a href="mailto:yashwanth030400@gmail.com"><img src={emailIcon} alt="Email" /></a> 
          <a href="mailto:yashwanth030400@gmail.com">yashwanth030400@gmail.com</a>
        </div>
        <div>
        <a href="tel:+918074141011"><img src={phoneIcon} alt="Phone No" /></a>
          <a href="tel:+918074141011">(+91) 8074141011</a>
        </div>  
      </div>
      {/* <Form></Form> */}
    </Container>
  )
}