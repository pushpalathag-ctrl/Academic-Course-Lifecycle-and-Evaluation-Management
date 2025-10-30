import React from "react";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #009688 0%, #00796b 100%)',
      color: 'white',
      marginTop: 'auto',
      padding: '40px 20px 20px',
      boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.1)',
      position: 'relative',
      bottom: 0,
      width: '100%'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px',
          marginBottom: '30px',
          paddingBottom: '30px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          {/* Brand Section */}
          <div>
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              margin: '0 0 15px 0',
              color: 'white'
            }}>
              SmartLearn Portal
            </h3>
            <p style={{
              fontSize: '14px',
              lineHeight: '1.6',
              margin: '0 0 15px 0',
              opacity: 0.9
            }}>
              Empowering learners worldwide with quality education and comprehensive courses designed for success.
            </p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              opacity: 0.9
            }}>
              <span>Made with</span>
              <Heart size={16} fill="white" />
              <span>for education</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '700',
              margin: '0 0 15px 0',
              color: 'white'
            }}>
              Quick Links
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Courses', href: '/courses' },
                { label: 'Contact', href: '/contact' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' }
              ].map((link, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>
                  <a
                    href={link.href}
                    style={{
                      color: 'white',
                      textDecoration: 'none',
                      fontSize: '14px',
                      opacity: 0.9,
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.opacity = '1';
                      e.target.style.transform = 'translateX(5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.opacity = '0.9';
                      e.target.style.transform = 'translateX(0)';
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '700',
              margin: '0 0 15px 0',
              color: 'white'
            }}>
              Contact Us
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              <li style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '12px',
                fontSize: '14px',
                opacity: 0.9
              }}>
                <Mail size={16} />
                <a
                  href="mailto:support@smartlearn.com"
                  style={{
                    color: 'white',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  support@smartlearn.com
                </a>
              </li>
              <li style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '12px',
                fontSize: '14px',
                opacity: 0.9
              }}>
                <Phone size={16} />
                <span>+91 (123) 456-7890</span>
              </li>
              <li style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                fontSize: '14px',
                opacity: 0.9
              }}>
                <MapPin size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>123 Learning Street, Education City, US</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          flexDirection: window.innerWidth < 768 ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '15px',
          fontSize: '14px'
        }}>
          <p style={{
            margin: 0,
            opacity: 0.9
          }}>
            © {new Date().getFullYear()} <strong>SmartLearn Portal</strong>. All rights reserved.
          </p>

          {/* Social Links */}
          <div style={{
            display: 'flex',
            gap: '15px',
            alignItems: 'center'
          }}>
            <span style={{
              fontSize: '14px',
              opacity: 0.9
            }}>
              Follow us:
            </span>
            {[
              { name: 'Facebook', url: 'https://facebook.com' },
              { name: 'Twitter', url: 'https://twitter.com' },
              { name: 'LinkedIn', url: 'https://linkedin.com' },
              { name: 'Instagram', url: 'https://instagram.com' }
            ].map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '14px',
                  opacity: 0.9,
                  transition: 'all 0.3s ease',
                  fontWeight: '500'
                }}
                onMouseEnter={(e) => {
                  e.target.style.opacity = '1';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.opacity = '0.9';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}