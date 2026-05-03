import '../App.css';

const ContactsPage = () => {
  return (
    <div className="contacts-page">
      <h1>Контакты</h1>
      
      <div className="contacts-grid">
        <div className="contacts-info">
          <h2>Адрес:</h2>
          <p>Россия, 191025, г. Санкт-Петербург, Невский пр., д. 1</p>

          <h2>Билетная касса, заказ экскурсий:</h2>
          <p>(812) 123-45-67</p>

          <h2>Режим работы кассы Дворца:</h2>
          <ul className="work-schedule">
            <li><strong>понедельник:</strong> выходной</li>
            <li><strong>вторник-суббота:</strong> с 11.00 до 19.00 час.</li>
            <li><strong>воскресенье:</strong> с 11.00 до 17.00 час.</li>
            <li><strong>перерыв:</strong> с 14.00 до 14.30 час.</li>
          </ul>

          <h2>Аренда концертного/конференц зала:</h2>
          <p>(812) 123-45-67</p>

          <h2>ВКонтакте:</h2>
          <p><a href="https://vk.com/nevskiy1">vk.com/nevskiy1</a></p>
        </div>

        <div className="map-placeholder">
          <div className="fake-map">📍 Карта: Невский пр., д. 1</div>
        </div>
      </div>

      <div className="site-map">
        <h2>Карта сайта</h2>
        <div className="site-map-grid">
          <div>
            <h3>Мероприятия</h3>
            <ul>
              <li>Экскурсии</li>
              <li>Концерты</li>
              <li>Афиша</li>
            </ul>
          </div>
          <div>
            <h3>Контакты</h3>
            <p>г. Санкт-Петербург, Невский пр., д. 1</p>
            <p><a href="mailto:text@mail.ru">text@mail.ru</a></p>
            <p>(812) 123-45-67</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;