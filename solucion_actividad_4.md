Parte 4: Investigación Guiada

Busca en internet, responde las preguntas e incluye un ejemplo corto de código para cada punto:

1.¿Qué es la propiedad key en React cuando renderizamos listas y por qué es importante incluirla?
2.¿Qué es el renderizado condicional en React y cómo se usa el operador ternario ? : dentro de JSX?
3.¿Qué hace el evento onChange en un elemento <input>?
4.¿Qué es el "Single Source of Truth" (Única fuente de verdad) en los formularios controlados de React?
5.¿Qué diferencia hay entre pasar una función como referencia (onClick={miFuncion}) y llamarla directamente (onClick={miFuncion()})?

SOLUCION:

1. Ayuda a React a identificar qué elementos de una lista han cambiado, se han agregado o se han eliminado, mejorando el rendimiento.
// Ejemplo: Usar un ID único del dato 
{items.map(item => <li key={item.id}>{item.name}</li>)}

2. Permite mostrar diferentes elementos visuales según se cumpla o no una condición.
// Ejemplo: si_es_verdadero : si_es_falso
{isLoggedIn ? <p>Bienvenido</p> : <p>Inicia sesión</p>}

3. Se dispara cada vez que el usuario escribe, borra o modifica el valor dentro de un campo de texto (<input>).
 // Ejemplo: Capturar el valor escrito por el usuario
<input onChange={(e) => console.log(e.target.value)} />
 
 4. Significa que el estado de React (useState) maneja el valor real del input, evitando que el navegador guarde un dato diferente al que tiene el código de React.
// Ejemplo: El input obedece ciegamente a la variable 'valor'
<input value={valor} onChange={(e) => setValor(e.target.value)} />

5. onClick={miFuncion} (Referencia): La función se ejecuta solo cuando haces clic.
onClick={miFuncion()} (Llamada): La función se ejecuta automáticamente al cargar la página, lo cual suele romper la aplicación.

