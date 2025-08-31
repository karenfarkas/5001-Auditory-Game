import { useNavigate, useParams } from 'react-router-dom';
import { useRef, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import { FaArrowRightLong } from "react-icons/fa6";

// Image for first round
import round_1_img from '../../assets/colorblindness/round1_img.png';

// Audio files for instructions
import round_1_sound from '../../assets/audio/AuditoryRound1.mp3';
import round_2_sound from '../../assets/audio/AuditoryRound2.mp3';
import round_3_sound from '../../assets/audio/AuditoryRound3.mp3';
import round_4_sound from '../../assets/audio/AuditoryRound4.mp3';

function getCardBody(roundNumber) {
  const instructions = {
    1: [
      "In this round, you will have 30 seconds to pop as many red, green, or yellow balloons as possible.",
      "You will hear instructions to pop either a red, green, or yellow balloon.",
      "Popping the correct color increases your score, while popping the wrong one decreases your score and increases the computer's.",
      "Make sure your computer volume is at least 50%.",
      "Click the arrow to begin!"
    ],
    2: [
      "In this round, you will play just as you did last round, except you will be unable to hear the audio to simulate an audio impairment.",
      "You still need to pop the correct color: red, green, or yellow."
    ],
    3: [
      "This round combines text and audio again.",
      "The audio will be enabled and a line of text underneath the time bar will indicate which color to pop (red, green, or yellow).",
      "Scoring works the same: correct = +1 for you, wrong = -1 for you and +1 for the computer.",
      "Make sure your computer volume is at least 50%."
    ],
    4: [
      "This final round simulates an auditory impairment scenario with assistance from the line of text underneath the time bar.",
      "You will need to pop the correct color: red, green, or yellow."
    ]
  };

  if (roundNumber === 1) {
    return (
      <Row className="align-items-center p-4">
        <Col xs={12} md={6} className="d-flex flex-column justify-content-center">
          <ul style={{ listStyleType: 'none', padding: 0, textAlign: 'left', fontSize: '1.1rem' }}>
            {instructions[roundNumber].map((line, idx) => (
              <li key={idx} style={{ marginBottom: '1rem' }}>{line}</li>
            ))}
          </ul>
        </Col>
        <Col xs={12} md={6} className="d-flex justify-content-center">
          <Image src={round_1_img} alt="Man looking at balloons" fluid />
        </Col>
      </Row>
    );
  }

  return (
    <Row className="justify-content-center p-4">
      <Col xs={12} md={8} className="d-flex flex-column justify-content-center">
        <ul style={{ listStyleType: 'none', padding: 0, textAlign: 'left', fontSize: '1.1rem' }}>
          {instructions[roundNumber].map((line, idx) => (
            <li key={idx} style={{ marginBottom: '1rem' }}>{line}</li>
          ))}
        </ul>
      </Col>
    </Row>
  );
}

export default function Round({ roundNumber }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const round = roundNumber || Number(id) || 1;

  const audioMap = {
    1: round_1_sound,
    2: round_2_sound,
    3: round_3_sound,
    4: round_4_sound
  };
  const audioRef = useRef(null);

  // Play instruction audio
  useEffect(() => {
    if (audioMap[round]) {
      audioRef.current = new Audio(audioMap[round]);
      audioRef.current.play().catch((err) => {
        console.warn("Audio play prevented: ", err);
      });
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, [round]);

  const handleArrowClick = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    navigate(`/auditory/game/${round}`);
  };

  return (
    <Container fluid className="fullscreen-flex" style={{ backgroundColor: '#e5e9f2' }}>
      <Card style={{ backgroundColor: '#B6D5EBBF' }}>
        <Card.Header>
          <Card.Title><h2>Auditory – Round {round}/4</h2></Card.Title>
        </Card.Header>
        <Card.Body style={{ maxHeight: '50vh', overflowY: 'auto' }}>
          {getCardBody(round)}
        </Card.Body>
        <Card.Footer className="d-flex justify-content-end">
          <Button 
            size="lg" 
            variant='link' 
            style={{ color: 'black'}} 
            onClick={handleArrowClick}
          >
            <FaArrowRightLong />
          </Button>
        </Card.Footer>
      </Card>
    </Container>
  );
}
