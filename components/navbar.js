class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background: linear-gradient(135deg, #065f46 0%, #047857 100%);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .logo {
          color: white;
          font-weight: bold;
          font-size: 1.5rem;
          font-family: 'Playfair Display', serif;
          display: flex;
          align-items: center;
        }
        .logo i {
          margin-right: 0.5rem;
        }
        ul {
          display: flex;
          gap: 1.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        a {
          color: white;
          text-decoration: none;
          transition: opacity 0.2s;
          font-weight: 500;
          display: flex;
          align-items: center;
        }
        a:hover {
          opacity: 0.8;
        }
        a i {
          margin-right: 0.25rem;
        }
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
        }
        @media (max-width: 768px) {
          ul {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: #065f46;
            flex-direction: column;
            padding: 1rem;
            gap: 0.5rem;
          }
          ul.show {
            display: flex;
          }
          .mobile-menu-btn {
            display: block;
          }
        }
      </style>
      <nav>
        <a href="/" class="logo">
          <i data-feather="droplet"></i>
          L'Or Vert Tunisien
        </a>
        <button class="mobile-menu-btn">
          <i data-feather="menu"></i>
        </button>
        <ul>
          <li><a href="/"><i data-feather="home"></i> Accueil</a></li>
          <li><a href="/products.html"><i data-feather="shopping-bag"></i> Produits</a></li>
          <li><a href="/about.html"><i data-feather="info"></i> À Propos</a></li>
          <li><a href="/contact.html"><i data-feather="mail"></i> Contact</a></li>
          <li><a href="/cart.html"><i data-feather="shopping-cart"></i> Panier</a></li>
        </ul>
      </nav>
    `;
    
    // Mobile menu toggle
    const mobileMenuBtn = this.shadowRoot.querySelector('.mobile-menu-btn');
    const menu = this.shadowRoot.querySelector('ul');
    
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        menu.classList.toggle('show');
      });
    }
    
    // Initialize Feather Icons in shadow DOM
    if (typeof feather !== 'undefined') {
      feather.replace();
    }
  }
}

customElements.define('custom-navbar', CustomNavbar);