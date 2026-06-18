import { useState, useEffect, useRef } from 'react'

// ── Particle canvas background ────────────────────────────────────────────────
function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const count = 120
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2.5 + 0.8,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.5 + 0.15,
      blinkRate: Math.random() * 0.03 + 0.01,
      blinkPhase: Math.random() * Math.PI * 2,
    }))

    let time = 0
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time++
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        
        // Add blinking effect
        const blinkAlpha = p.alpha * (0.5 + 0.5 * Math.sin(time * p.blinkRate + p.blinkPhase))
        
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${blinkAlpha})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      style={{ zIndex: 0, position: 'fixed', top: 0, left: 0 }}
    />
  )
}

// Add CSS animation styles
const styles = `
  @keyframes gradientFlow {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  @keyframes glow {
    0% {
      box-shadow: 0 0 20px rgba(167, 139, 250, 0.5), inset 0 0 20px rgba(167, 139, 250, 0.1);
    }
    50% {
      box-shadow: 0 0 50px rgba(96, 165, 250, 0.7), inset 0 0 30px rgba(96, 165, 250, 0.2);
    }
    100% {
      box-shadow: 0 0 20px rgba(167, 139, 250, 0.5), inset 0 0 20px rgba(167, 139, 250, 0.1);
    }
  }

  .animated-gradient-btn {
    background: linear-gradient(
      90deg,
      #a78bfa 0%,
      #60a5fa 25%,
      #2dd4bf 50%,
      #60a5fa 75%,
      #a78bfa 100%
    );
    background-size: 200% 100%;
    animation: gradientFlow 8s ease infinite;
  }

  .animated-gradient-btn:hover {
    animation: gradientFlow 4s ease infinite, glow 3s ease infinite;
  }
`

export function LandingPage({ onGetStarted }) {
  const [hoveredFeature, setHoveredFeature] = useState(null)

  const features = [
    {
      id: 1,
      icon: '⚡',
      title: 'Multi-Model AI',
      description: 'Access ChatGPT, Claude, Gemini, DeepSeek, and more in one place—all powered by OpenRouter.'
    },
    {
      id: 2,
      icon: '🚀',
      title: 'Lightning Fast',
      description: 'Real-time streaming responses that appear character-by-character for an interactive experience.'
    },
    {
      id: 3,
      icon: '🎨',
      title: 'Image Generation',
      description: 'Create stunning visuals with advanced image generation powered by OpenRouter.'
    },
    {
      id: 4,
      icon: '💾',
      title: 'Chat History',
      description: 'Persistent chat sessions stored securely. Never lose your conversations again.'
    },
    {
      id: 5,
      icon: '🔐',
      title: 'Secure & Private',
      description: 'JWT-based authentication with secure password hashing and token management.'
    },
    {
      id: 6,
      icon: '📱',
      title: 'Fully Responsive',
      description: 'Beautiful on desktop, tablet, and mobile. Built with modern responsive design.'
    },
  ]

  const pricingPlans = [
    {
      name: 'Starter',
      price: 'Free',
      period: 'forever',
      features: ['100 messages/month', '2 AI models', 'Basic history', 'Community support'],
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$12',
      period: 'per month',
      features: ['Unlimited messages', 'All 10+ AI models', 'Full chat history', 'Priority support', 'Image generation'],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact sales',
      features: ['Custom limits', 'Dedicated support', 'API access', 'Advanced analytics', 'SSO integration'],
      highlighted: false,
    },
  ]

  return (
    <div style={{ background: '#000000', color: '#f8fafc', fontFamily: 'Inter, sans-serif', minHeight: '100vh', position: 'relative' }}>
      <ParticleBackground />
      <div style={{ position: 'relative', zIndex: 1 }}>
      <style>{styles}</style>
      {/* Navigation */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.5rem 2rem',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(250, 204, 21, 0.15)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(0, 0, 0, 0.8)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
          <span style={{ background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)', backgroundClip: 'text', color: 'transparent' }}>✨</span>
          Softleo Ai
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#features" style={{ color: '#f8fafc', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s', cursor: 'pointer' }}>Features</a>
          <a href="#pricing" style={{ color: '#f8fafc', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s', cursor: 'pointer' }}>Pricing</a>
          <a href="#faq" style={{ color: '#f8fafc', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.3s', cursor: 'pointer' }}>FAQ</a>
          <button
            onClick={onGetStarted}
            style={{
              background: 'linear-gradient(90deg, #a78bfa 0%, #60a5fa 100%)',
              color: '#0a0f1a',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '999px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '0.95rem',
              boxShadow: '0 0 20px rgba(167, 139, 250, 0.3)',
              transition: 'transform 0.3s',
            }}
            className="animated-gradient-btn"
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)'
            }}
          >
            Log In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        padding: '6rem 2rem',
        maxWidth: '1400px',
        margin: '0 auto',
        alignItems: 'center',
      }}>
        <div>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '900',
            lineHeight: '1.1',
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 50%, #2dd4bf 100%)',
            backgroundClip: 'text',
            color: 'transparent',
          }}>
            The Future of AI Conversations
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: '#cbd5e1',
            marginBottom: '2rem',
            lineHeight: '1.6',
          }}>
            Access all the world's best AI models in one elegant interface. Compare responses, switch models, and chat with multiple AIs simultaneously—all for less than a single premium subscription.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <button
              onClick={onGetStarted}
              style={{
                background: 'linear-gradient(90deg, #a78bfa 0%, #60a5fa 50%, #2dd4bf 100%)',
                color: '#0a0f1a',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '999px',
                fontWeight: '700',
                cursor: 'pointer',
                fontSize: '1rem',
                boxShadow: '0 0 30px rgba(167, 139, 250, 0.4)',
                transition: 'transform 0.3s',
              }}
              className="animated-gradient-btn"
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
              }}
            >
              Get Started Free →
            </button>
            <button
              style={{
                background: 'transparent',
                color: '#a78bfa',
                border: '2px solid rgba(167, 139, 250, 0.3)',
                padding: '1rem 2rem',
                borderRadius: '999px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(167, 139, 250, 0.1)'
                e.target.style.borderColor = 'rgba(167, 139, 250, 0.6)'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent'
                e.target.style.borderColor = 'rgba(167, 139, 250, 0.3)'
              }}
            >
              Watch Demo
            </button>
          </div>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.95rem', color: '#94a3b8' }}>
            <span>✓ No credit card required</span>
            <span>✓ 100 free messages</span>
            <span>✓ 10+ AI models</span>
          </div>
        </div>

        <div style={{
          position: 'relative',
          height: '500px',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, rgba(167, 139, 250, 0.1) 0%, rgba(96, 165, 250, 0.05) 100%)',
          border: '1px solid rgba(167, 139, 250, 0.2)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 60% 40%, rgba(167, 139, 250, 0.1) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />
          
          {/* Chat Demo */}
          <div style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '1rem', borderRadius: '12px', maxWidth: '80%' }}>
              <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>What's the future of AI?</p>
            </div>
            <div style={{ background: 'rgba(167, 139, 250, 0.1)', padding: '1rem', borderRadius: '12px', maxWidth: '85%', marginLeft: 'auto' }}>
              <p style={{ fontSize: '0.9rem', color: '#c7d2e0' }}>AI will revolutionize every industry by 2026...</p>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '1rem', borderRadius: '12px', maxWidth: '75%' }}>
              <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>Compare with other models?</p>
            </div>
          </div>
          
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              {['ChatGPT', 'Claude', 'Gemini'].map((model) => (
                <span
                  key={model}
                  style={{
                    background: 'rgba(167, 139, 250, 0.2)',
                    color: '#a78bfa',
                    padding: '0.5rem 1rem',
                    borderRadius: '999px',
                    fontSize: '0.8rem',
                  }}
                >
                  {model}
                </span>
              ))}
            </div>
            <input
              type="text"
              placeholder="Ask anything..."
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(167, 139, 250, 0.2)',
                color: '#f8fafc',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                fontSize: '0.9rem',
                outline: 'none',
              }}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '6rem 2rem', background: 'rgba(167, 139, 250, 0.02)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '900',
            textAlign: 'center',
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)',
            backgroundClip: 'text',
            color: 'transparent',
          }}>
            Why Choose Softleo Ai?
          </h2>
          <p style={{
            textAlign: 'center',
            color: '#94a3b8',
            fontSize: '1.1rem',
            marginBottom: '4rem',
            maxWidth: '600px',
            margin: '0 auto 4rem',
          }}>
            Everything you need for intelligent conversations at your fingertips
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
          }}>
            {features.map((feature) => (
              <div
                key={feature.id}
                onMouseEnter={() => setHoveredFeature(feature.id)}
                onMouseLeave={() => setHoveredFeature(null)}
                style={{
                  background: hoveredFeature === feature.id
                    ? 'linear-gradient(135deg, rgba(167, 139, 250, 0.15) 0%, rgba(96, 165, 250, 0.1) 100%)'
                    : 'rgba(255, 255, 255, 0.02)',
                  border: `1px solid ${hoveredFeature === feature.id ? 'rgba(167, 139, 250, 0.3)' : 'rgba(167, 139, 250, 0.1)'}`,
                  padding: '2rem',
                  borderRadius: '16px',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                  transform: hoveredFeature === feature.id ? 'translateY(-8px)' : 'translateY(0)',
                }}
              >
                <div style={{
                  fontSize: '2.5rem',
                  marginBottom: '1rem',
                  display: 'inline-block',
                  padding: '1rem',
                  background: 'rgba(167, 139, 250, 0.1)',
                  borderRadius: '12px',
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: '6rem 2rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '900',
            textAlign: 'center',
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)',
            backgroundClip: 'text',
            color: 'transparent',
          }}>
            Simple, Transparent Pricing
          </h2>
          <p style={{
            textAlign: 'center',
            color: '#94a3b8',
            fontSize: '1.1rem',
            marginBottom: '4rem',
            maxWidth: '600px',
            margin: '0 auto 4rem',
          }}>
            Choose the plan that fits your needs
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
          }}>
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                style={{
                  background: plan.highlighted
                    ? 'linear-gradient(135deg, rgba(167, 139, 250, 0.2) 0%, rgba(96, 165, 250, 0.1) 100%)'
                    : 'rgba(255, 255, 255, 0.02)',
                  border: `2px solid ${plan.highlighted ? 'rgba(167, 139, 250, 0.4)' : 'rgba(167, 139, 250, 0.1)'}`,
                  padding: '2.5rem',
                  borderRadius: '16px',
                  position: 'relative',
                  transform: plan.highlighted ? 'scale(1.05)' : 'scale(1)',
                  transition: 'all 0.3s',
                }}
              >
                {plan.highlighted && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(90deg, #a78bfa 0%, #60a5fa 100%)',
                    color: '#0a0f1a',
                    padding: '0.5rem 1rem',
                    borderRadius: '999px',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                  }}>
                    MOST POPULAR
                  </div>
                )}
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                  {plan.name}
                </h3>
                <div style={{ marginBottom: '2rem' }}>
                  <span style={{
                    fontSize: '2.5rem',
                    fontWeight: '900',
                    background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}>
                    {plan.price}
                  </span>
                  <span style={{ color: '#94a3b8', marginLeft: '0.5rem' }}>
                    {plan.period}
                  </span>
                </div>
                <ul style={{ marginBottom: '2rem', listStyle: 'none', padding: 0 }}>
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      style={{
                        color: '#cbd5e1',
                        padding: '0.75rem 0',
                        borderBottom: '1px solid rgba(167, 139, 250, 0.1)',
                      }}
                    >
                      ✓ {feature}
                    </li>
                  ))}
                </ul>
                <button
                  style={{
                    width: '100%',
                    background: plan.highlighted
                      ? 'linear-gradient(90deg, #a78bfa 0%, #60a5fa 50%, #2dd4bf 100%)'
                      : 'transparent',
                    color: plan.highlighted ? '#0a0f1a' : '#a78bfa',
                    border: plan.highlighted ? 'none' : '2px solid rgba(167, 139, 250, 0.3)',
                    padding: '1rem',
                    borderRadius: '12px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    transition: 'all 0.3s',
                  }}
                  className={plan.highlighted ? 'animated-gradient-btn' : ''}
                  onClick={onGetStarted}
                  onMouseEnter={(e) => {
                    if (!plan.highlighted) {
                      e.target.style.background = 'rgba(167, 139, 250, 0.1)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!plan.highlighted) {
                      e.target.style.background = 'transparent'
                    }
                  }}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '6rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(167, 139, 250, 0.1) 0%, rgba(96, 165, 250, 0.05) 100%)',
      }}>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '900',
          marginBottom: '1rem',
        }}>
          Ready to Experience the Future?
        </h2>
        <p style={{
          color: '#cbd5e1',
          fontSize: '1.1rem',
          marginBottom: '2rem',
          maxWidth: '600px',
          margin: '0 auto 2rem',
        }}>
          Join thousands of users already enjoying unlimited AI conversations with all the world's best models.
        </p>
        <button
          onClick={onGetStarted}
          style={{
            background: 'linear-gradient(90deg, #a78bfa 0%, #60a5fa 50%, #2dd4bf 100%)',
            color: '#0a0f1a',
            border: 'none',
            padding: '1.2rem 3rem',
            borderRadius: '999px',
            fontWeight: '700',
            cursor: 'pointer',
            fontSize: '1.1rem',
            boxShadow: '0 0 40px rgba(167, 139, 250, 0.5)',
            transition: 'transform 0.3s',
          }}
          className="animated-gradient-btn"
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-4px)'
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)'
          }}
        >
          Start Free Now →
        </button>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '3rem 2rem',
        borderTop: '1px solid rgba(167, 139, 250, 0.1)',
        textAlign: 'center',
        color: '#94a3b8',
      }}>
        <p>© 2026 Softleo Ai. All rights reserved. Made with ❤️ by Y Combinator Alumni.</p>
      </footer>
      </div>
    </div>
  )
}
