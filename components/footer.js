class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #064e3b;
          color: white;
          padding: 3rem 2rem;
          text-align: center;
        }
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          text-align: left;
        }
        .footer-column h3 {
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          color: #d1fae5;
          font-family: 'Playfair Display', serif;
        }
        .footer-column ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-column li {
          margin-bottom: 0.75rem;
        }
        .footer-column a {
          color: white;
          text-decoration: none;
          transition: color 0.2s;
          display: flex;
          align-items: center;
        }
        .footer-column a:hover {
          color: #a7f3d0;
        }
        .footer-column a i {
          margin-right: 0.5rem;
          width: 16px;
        }
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        .social-links a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          transition: background 0.2s;
        }
        .social-links a:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      </style>
      <!-- Your HTML content would go here -->
    `;
  }
}