import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Heart, Star } from 'lucide-react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const products = [
    { id: 1, name: 'Ruby Rouge', color: '#0fdb3b', price: 'Rs:2000', rating: 5 },
    { id: 2, name: 'Velvet Rose', color: '#C85A54', price: 'Rs:2000', rating: 5 },
    { id: 3, name: 'Nude Luxe', color: '#D4A59A', price: 'Rs:2000', rating: 4 },
    { id: 4, name: 'Berry Bliss', color: '#9B2847', price: 'Rs:2000', rating: 5 },
    { id: 5, name: 'Coral Dream', color: '#FF7F50', price: 'Rs:2000', rating: 4 },
    { id: 6, name: 'Plum Perfect', color: '#8E4585', price: 'Rs:2000', rating: 5 },
  ];

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #fce7f3, #ffffff, #ffe4e6)'
    }}>
      {/* Header */}
      <header style={{
        backgroundColor: 'white',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 0'
          }}>
            <div style={{
              fontSize: '1.875rem',
              fontWeight: 'bold',
              background: 'linear-gradient(to right, #db2777, #e11d48)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              RAHIBA
            </div>
            
            <nav style={{
              display: window.innerWidth >= 768 ? 'flex' : 'none',
              gap: '2rem'
            }}>
              <a href="#home" style={{
                color: '#374151',
                textDecoration: 'none',
                transition: 'color 0.3s'
              }}>Home</a>
              <a href="#products" style={{
                color: '#374151',
                textDecoration: 'none',
                transition: 'color 0.3s'
              }}>Products</a>
              <a href="#about" style={{
                color: '#374151',
                textDecoration: 'none',
                transition: 'color 0.3s'
              }}>About</a>
              <a href="#contact" style={{
                color: '#374151',
                textDecoration: 'none',
                transition: 'color 0.3s'
              }}>Contact</a>
            </nav>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <ShoppingCart style={{
                color: '#374151',
                cursor: 'pointer',
                transition: 'color 0.3s'
              }} />
              <button 
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: window.innerWidth >= 768 ? 'none' : 'block'
                }}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{
            backgroundColor: 'white',
            borderTop: '1px solid #e5e7eb'
          }}>
            <nav style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              padding: '1rem'
            }}>
              <a href="#home" style={{ color: '#374151', textDecoration: 'none' }}>Home</a>
              <a href="#products" style={{ color: '#374151', textDecoration: 'none' }}>Products</a>
              <a href="#about" style={{ color: '#374151', textDecoration: 'none' }}>About</a>
              <a href="#contact" style={{ color: '#374151', textDecoration: 'none' }}>Contact</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '5rem 1rem'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: window.innerWidth >= 768 ? '1fr 1fr' : '1fr',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h1 style={{
                fontSize: window.innerWidth >= 768 ? '3.75rem' : '3rem',
                fontWeight: 'bold',
                color: '#111827',
                lineHeight: '1.2',
                margin: 0
              }}>
                Your Lips,
                <span style={{
                  display: 'block',
                  background: 'linear-gradient(to right, #db2777, #e11d48)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Your Statement
                </span>
              </h1>
              <p style={{
                fontSize: '1.25rem',
                color: '#4b5563',
                margin: 0
              }}>
                Discover the perfect shade that defines your unique beauty. Luxurious, long-lasting, and made for you.
              </p>
              <button style={{
                background: 'linear-gradient(to right, #db2777, #e11d48)',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '9999px',
                fontSize: '1.125rem',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s',
                width: 'fit-content'
              }}>
                Shop Collection
              </button>
            </div>
            
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, #f472b6, #fb7185)',
                borderRadius: '9999px',
                filter: 'blur(60px)',
                opacity: 0.3
              }}></div>
              <div style={{
                position: 'relative',
                backgroundColor: 'white',
                borderRadius: '1.5rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                padding: '3rem',
                transition: 'transform 0.3s'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1rem'
                }}>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div key={i} style={{ position: 'relative' }}>
                      <div style={{
                        height: '6rem',
                        borderRadius: '0.5rem',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        background: `linear-gradient(135deg, ${products[i].color} 0%, ${products[i].color}dd 100%)`,
                        transition: 'transform 0.3s',
                        cursor: 'pointer'
                      }}></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" style={{
        padding: '5rem 0',
        backgroundColor: 'white'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{
              fontSize: '2.25rem',
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: '1rem'
            }}>Our Collection</h2>
            <p style={{
              fontSize: '1.25rem',
              color: '#4b5563',
              margin: 0
            }}>Explore our signature shades crafted for every mood</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: window.innerWidth >= 1024 ? 'repeat(3, 1fr)' : window.innerWidth >= 768 ? 'repeat(2, 1fr)' : '1fr',
            gap: '2rem'
          }}>
            {products.map((product) => (
              <div key={product.id} style={{
                background: 'linear-gradient(to bottom right, #fce7f3, #ffe4e6)',
                borderRadius: '1rem',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                transition: 'transform 0.3s'
              }}>
                <div style={{
                  position: 'relative',
                  height: '16rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '2rem'
                }}>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom right, transparent, #fce7f3)',
                    opacity: 0,
                    transition: 'opacity 0.3s'
                  }}></div>
                  <div style={{
                    position: 'relative',
                    width: '8rem',
                    height: '12rem',
                    borderTopLeftRadius: '9999px',
                    borderTopRightRadius: '9999px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                    background: `linear-gradient(180deg, ${product.color} 0%, ${product.color}cc 100%)`
                  }}></div>
                  <button 
                    onClick={() => toggleFavorite(product.id)}
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      backgroundColor: 'white',
                      borderRadius: '9999px',
                      padding: '0.5rem',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'box-shadow 0.3s'
                    }}
                  >
                    <Heart 
                      style={{
                        width: '1.25rem',
                        height: '1.25rem',
                        fill: favorites.includes(product.id) ? '#db2777' : 'none',
                        color: favorites.includes(product.id) ? '#db2777' : '#9ca3af'
                      }}
                    />
                  </button>
                </div>
                
                <div style={{
                  padding: '1.5rem',
                  backgroundColor: 'white'
                }}>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#111827',
                    marginBottom: '0.5rem'
                  }}>{product.name}</h3>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem'
                  }}>
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        style={{
                          width: '1rem',
                          height: '1rem',
                          fill: i < product.rating ? '#facc15' : 'none',
                          color: i < product.rating ? '#facc15' : '#d1d5db'
                        }}
                      />
                    ))}
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span style={{
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      color: '#db2777'
                    }}>{product.price}</span>
                    <button style={{
                      background: 'linear-gradient(to right, #db2777, #e11d48)',
                      color: 'white',
                      padding: '0.5rem 1.5rem',
                      borderRadius: '9999px',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'box-shadow 0.3s'
                    }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{
        padding: '5rem 0',
        background: 'linear-gradient(to bottom right, #db2777, #e11d48)',
        color: 'white'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: window.innerWidth >= 768 ? '1fr 1fr' : '1fr',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h2 style={{
                fontSize: '2.25rem',
                fontWeight: 'bold',
                margin: 0
              }}>About Rahiba</h2>
              <p style={{
                fontSize: '1.125rem',
                opacity: 0.9,
                margin: 0
              }}>
                Rahiba is more than just lipstick—it's an expression of confidence, elegance, and individuality. 
                Each shade is carefully crafted with premium ingredients to deliver vibrant color, luxurious texture, 
                and all-day comfort.
              </p>
              <p style={{
                fontSize: '1.125rem',
                opacity: 0.9,
                margin: 0
              }}>
                We believe every woman deserves to feel empowered and beautiful. That's why we create products 
                that celebrate diversity and enhance natural beauty.
              </p>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem'
            }}>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '1rem',
                padding: '1.5rem',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '2.25rem',
                  fontWeight: 'bold',
                  marginBottom: '0.5rem'
                }}>100%</div>
                <div style={{ fontSize: '0.875rem' }}>Cruelty Free</div>
              </div>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '1rem',
                padding: '1.5rem',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '2.25rem',
                  fontWeight: 'bold',
                  marginBottom: '0.5rem'
                }}>24h</div>
                <div style={{ fontSize: '0.875rem' }}>Long Lasting</div>
              </div>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '1rem',
                padding: '1.5rem',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '2.25rem',
                  fontWeight: 'bold',
                  marginBottom: '0.5rem'
                }}>50+</div>
                <div style={{ fontSize: '0.875rem' }}>Shades</div>
              </div>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '1rem',
                padding: '1.5rem',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '2.25rem',
                  fontWeight: 'bold',
                  marginBottom: '0.5rem'
                }}>★★★★★</div>
                <div style={{ fontSize: '0.875rem' }}>Rated</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#111827',
        color: 'white',
        padding: '3rem 0'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: window.innerWidth >= 768 ? 'repeat(4, 1fr)' : '1fr',
            gap: '2rem'
          }}>
            <div>
              <div style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                background: 'linear-gradient(to right, #f472b6, #fb7185)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '1rem'
              }}>
                RAHIBA
              </div>
              <p style={{ color: '#9ca3af', margin: 0 }}>Elevate your beauty, express your confidence.</p>
            </div>
            <div>
              <h3 style={{
                fontWeight: '600',
                marginBottom: '1rem'
              }}>Shop</h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}>
                <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>All Products</a></li>
                <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>New Arrivals</a></li>
                <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>Best Sellers</a></li>
              </ul>
            </div>
            <div>
              <h3 style={{
                fontWeight: '600',
                marginBottom: '1rem'
              }}>Company</h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}>
                <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>About Us</a></li>
                <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>Contact</a></li>
                <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 style={{
                fontWeight: '600',
                marginBottom: '1rem'
              }}>Follow Us</h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}>
                <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>Instagram</a></li>
                <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>Facebook</a></li>
                <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}>TikTok</a></li>
              </ul>
            </div>
          </div>
          <div style={{
            borderTop: '1px solid #374151',
            marginTop: '2rem',
            paddingTop: '2rem',
            textAlign: 'center',
            color: '#9ca3af'
          }}>
            <p style={{ margin: 0 }}>&copy; 2026 Rahiba. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}