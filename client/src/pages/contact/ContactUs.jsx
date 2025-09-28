import React, { useState } from 'react';
import './ContactUs.css'; // Add your custom CSS styling here

const ContactUs = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccessMessage('Your request has been sent successfully!');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="contact-us-container">
      <h1>Contact Us</h1>
      
      {/* Contact Form */}
      <div className="contact-form">
        <h2>Send Us a Request</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject:</label>
            <input
              type="text"
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message:</label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">Send Request</button>
        </form>
        
        {successMessage && <p className="success-message">{successMessage}</p>}
      </div>

      {/* Admin Contact Info */}
      <div className="admin-contact-info">
        <h2>Contact Details</h2>
        <p><strong>Phone:</strong> +91 8332486348</p>
        <p><strong>Email:</strong> webmaster123@gmail.com</p>
        <p><strong>Location:</strong> MG Road, Gudgaon</p>
      </div>

      {/* Company Details */}
      <div className="company-info">
        <h2>Company Information</h2>
        <p><strong>Mail Us:</strong><br />
          Grih Utpad Private Limited,<br />
          Buildings Alyssa, Begonia &<br />
          Clove Embassy Tech Village,<br />
          Outer Ring Road, Devarabeesanahalli Village,<br />
          Bengaluru, 560103,<br />
          Karnataka, India
        </p>

        <p><strong>Registered Office Address:</strong><br />
          Grih Utpad Private Limited,<br />
          Buildings Alyssa, Begonia &<br />
          Clove Embassy Tech Village,<br />
          Outer Ring Road, Devarabeesanahalli Village,<br />
          Bengaluru, 560103,<br />
          Karnataka, India
        </p>

        <p><strong>CIN:</strong> U51109KA2012PTC066107</p>
        <p><strong>Telephone:</strong> 044-45614700 / 044-67415800</p>
      </div>
    </div>
  );
};

export default ContactUs;
