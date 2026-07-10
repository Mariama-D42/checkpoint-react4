import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Button, Card, Badge, Navbar, Nav, Container } from 'react-bootstrap'

class App extends React.Component {

  constructor(props) {
    super(props)
    this.state = {
      montre: false,
      secondes: 0,
      personne: {
        fullName: "Thomas Shelby",
        bio: "Chef du gang des Peaky Blinders de Birmingham. Vétéran de la Première Guerre mondiale, homme d'affaires et politicien redouté.",
        imgCarte: "/Tomas Shelby.jpg",
        profession: "Chef des Peaky Blinders"
      }
    }
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({ secondes: this.state.secondes + 1 })
    }, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.interval)
  }

  toggleMontre = () => {
    this.setState({ montre: !this.state.montre })
  }

  render() {
    const { montre, personne, secondes } = this.state

    return (
      <>
        {/* ── NAVBAR ── */}
        <Navbar style={{
          background: 'linear-gradient(90deg, #1a1a1a, #2c2c2c)',
          borderBottom: '2px solid #c9a84c',
          padding: '12px 0'
        }}>
          <Container>
            <Navbar.Brand href="#" style={{
              color: '#c9a84c',
              fontFamily: 'Georgia, serif',
              fontSize: '22px',
              fontWeight: 'bold',
              letterSpacing: '2px'
            }}>
              ⚔️ Peaky Blinders
            </Navbar.Brand>
            <Nav className="ms-auto">
              <Nav.Link href="#" style={{
                color: '#fff',
                fontWeight: '500',
                letterSpacing: '1px',
                marginRight: '10px',
                borderBottom: '2px solid transparent',
                transition: 'all 0.3s'
              }}
                onMouseEnter={e => e.target.style.borderBottom = '2px solid #c9a84c'}
                onMouseLeave={e => e.target.style.borderBottom = '2px solid transparent'}
              >Home</Nav.Link>
              <Nav.Link href="#" style={{
                color: '#fff',
                fontWeight: '500',
                letterSpacing: '1px',
                marginRight: '10px',
                borderBottom: '2px solid transparent',
                transition: 'all 0.3s'
              }}
                onMouseEnter={e => e.target.style.borderBottom = '2px solid #c9a84c'}
                onMouseLeave={e => e.target.style.borderBottom = '2px solid transparent'}
              >Goat</Nav.Link>
              <Nav.Link href="#" style={{
                color: '#fff',
                fontWeight: '500',
                letterSpacing: '1px',
                borderBottom: '2px solid transparent',
                transition: 'all 0.3s'
              }}
                onMouseEnter={e => e.target.style.borderBottom = '2px solid #c9a84c'}
                onMouseLeave={e => e.target.style.borderBottom = '2px solid transparent'}
              >Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* ── CONTENU ── */}
        <Container className="d-flex flex-column align-items-center py-5" style={{ gap: '20px' }}>

          {/* ── TIMER ── */}
          <Badge bg="secondary" style={{
            fontSize: '14px',
            padding: '10px 20px',
            borderRadius: '20px'
          }}>
            ⏱ Temps depuis le montage : {secondes} seconde{secondes > 1 ? 's' : ''}
          </Badge>

          {/* ── BOUTON ── */}
          <Button
            onClick={this.toggleMontre}
            variant={montre ? "danger" : "dark"}
            style={{
              borderRadius: '20px',
              padding: '10px 30px',
              fontWeight: '600'
            }}
          >
            {montre ? "Cacher le profil 👁" : "Afficher le profil 🎩"}
          </Button>

          {/* ── CARTE ── */}
          {montre && (
            <Card style={{
              width: '340px',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
            }}>
              <Card.Img
                variant="top"
                src={personne.imgCarte}
                alt="Tommy Shelby"
                style={{
                  height: '220px',
                  objectFit: 'cover',
                  objectPosition: 'top'
                }}
                onError={e => e.target.src = 'https://via.placeholder.com/340x220?text=Tommy+Shelby'}
              />
              <Card.Body style={{ textAlign: 'center', padding: '24px' }}>
                <Card.Title style={{
                  fontSize: '1.4rem',
                  fontWeight: '700',
                  color: '#1a1a1a'
                }}>
                  {personne.fullName}
                </Card.Title>
                <Badge bg="dark" className="mb-3">
                  {personne.profession}
                </Badge>
                <Card.Text style={{
                  color: '#666',
                  fontSize: '13px',
                  lineHeight: '1.6',
                  fontStyle: 'italic'
                }}>
                  {personne.bio}
                </Card.Text>
              </Card.Body>
            </Card>
          )}

        </Container>
      </>
    )
  }
}

export default App