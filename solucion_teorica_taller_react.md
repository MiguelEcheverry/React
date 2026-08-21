solucion adjunta parte #1

Responde brevemente con tus propias palabras antes de comenzar a programar:
¿Qué es un Evento en JavaScript y cómo se diferencia de un evento en React (por ejemplo, onclick vs onClick)?

¿Por qué en React no debemos modificar las variables directamente (ejemplo: let x = 5; x = 10;) y debemos usar el Estado (useState)?

¿Para qué sirve el método .map() en JavaScript cuando trabajamos con listas de datos en React?

SOLUCION:

-Eventos en JavaScript vs React: En JS 'nativo' se usan nombres en minúscula (onclick) y se pasa un str. En React se usa camelCase (onClick) y se pasa una función entre llaves.
-Por qué usar Estado (useState): React no detecta cambios en variables comunes. El estado obliga a React a re-renderizar el componente en la pantalla cuando los datos cambian.
-Para qué sirve .map(): Transforma un arreglo de datos puros en una lista de elementos visuales que React puede reflejar.