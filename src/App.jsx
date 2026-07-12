import "./App.css"
import Title from "./Title.jsx";
import ProductTab from "./ProductTab.jsx";
import MsgBox from "./msgBox.jsx";



function App() {
  return (
    <div>
      <Title></Title>
      <Title></Title>
      <ProductTab></ProductTab>
      <MsgBox userName = "bhavy" textColor = "blue"></MsgBox>
    </div>
  );
}

export default App
