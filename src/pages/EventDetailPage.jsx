import { useParams, Link } from 'react-router-dom';
import '../App.css';

const eventData = {
  1: {
    title: 'Антонио Вивальди. Времена года',
    mainImage: 'slider__main-image.png',
    orchestraImage: 'poster__image.png',   
    
    orchestra: 'Санкт-Петербургский камерный оркестр Olympic Orchestra',
    soloist: 'Надежда Троицкая (скрипка)',
    conductor: 'Илья Филькенштейн',
    artisticDirector: 'Алексей Степанов',
    description: `Музыка Вивальди на века!!!...`,
    price: '700–1900 руб.'
  }
};

const EventDetailPage = () => {
  const { id } = useParams();
  const event = eventData[id];

  if (!event) {
    return <div className="not-found">Мероприятие не найдено</div>;
  }

  return (
    <div className="event-detail">
      <img 
        src={`/images/${event.mainImage}`} 
        alt={event.title} 
        className="event-detail-main-image" 
      />
      
      <h1>{event.title}</h1>
      
      <div className="event-info-block">
        <img 
          src={`/images/${event.orchestraImage}`} 
          alt="Оркестр" 
          className="orchestra-image" 
        />
        
        <p><strong>{event.orchestra}</strong></p>
        <p>Солистка – {event.soloist}</p>
        <p>Дирижёр – {event.conductor}</p>
        <p>Художественный руководитель – {event.artisticDirector}</p>
      </div>

      <div className="description">
        <p>{event.description}</p>
      </div>

      <div className="program">
        <h2>Программа концерта</h2>
        <div className="program-part">
          <h3>1 отделение</h3>
          <ul>{event.program.part1.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
        <div className="program-part">
          <h3>2 отделение</h3>
          <ul>{event.program.part2.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
      </div>

      <div className="ticket-info">
        <div className="price">Стоимость билетов: {event.price}</div>
        <button className="btn-large">Заказать билет</button>
      </div>

      <Link to="/" className="back-link">← Назад к афише</Link>
    </div>
  );
};

export default EventDetailPage;