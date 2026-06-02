export default function Form() {
  return (
    <>
      <div className="container">
        <div className="form-content">
          <h2>Contact Us</h2>
          <p>
            Ready to take it to the next level? Let’s talk about your project or
            idea and find out how we can help your business grow. If you are
            looking for unique digital experiences that’s relatable to your
            users, drop us a line.
          </p>
        </div>

        <form>
          <input type="text" placeholder="Rose Caldwell" />
          <input type="text" placeholder="Email Address" />
          <input type="text" placeholder="Phone" />
          <input type="text" placeholder="Your Message" br />
        </form>
      </div>
    </>
  );
}
