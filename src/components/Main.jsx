import Button from "./Button";

export default function Main() {
  return (
    <>
      <div className="section-3">
        <div className="card card1">
          <img src="images/mainimg.svg" alt="" />
          <h2>CANADA</h2>
          <Button />
        </div>
        <div className="card card2">
          <img src="images/mainimg2.svg" alt="" />
          <h2>AUSTRALIA</h2>
          <Button />
        </div>
        <div className="card card3">
          <img src="images/mainimg3.svg" alt="" />
          <h2>UNITED KINGDOM</h2>
          <Button />
        </div>
      </div>
    </>
  );
}
