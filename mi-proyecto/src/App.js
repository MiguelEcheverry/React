import BotonInteractivo from './BotonInteractivo.jsx';
import FormularioTexto from './FormularioTexto.jsx';
import ListaTarjetas from './ListaTarjetas.jsx';

function App() {
  return (

    <div style={estilos.contenedor}>
      <h1>Eventos en React</h1>
      <BotonInteractivo />
      <FormularioTexto />
      <ListaTarjetas />
    </div>
  );
}
//cordial saludo docente santiago osorno, adjunto este bloque de codigo por decicion personal para completar y mejorar el diseño de la actividad//
const estilos = {
  contenedor: {
    maxWidth: '600px',
    margin: '50px auto',
    padding: '30px',
    backgroundColor: '#0a2138', 
    borderRadius: '16px',
    boxShadow: '0 10px 15px -3px rgba(2, 5, 36, 0.91), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#93c5fd',
  },
};

export default App;

