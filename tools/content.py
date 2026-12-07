# -*- coding: utf-8 -*-
# Contenido de la guía. Para sumar una sección nueva (ej. Travel GEA más adelante)
# alcanza con agregar un guide al final de GUIDES y volver a correr build.py.

CONTACT_MKT = "marketing@grupogea.la"
CONTACT_CRM = "connect@grupogea.la"

S = lambda t, b, img=None, tip=None, stat=None: dict(t=t, b=b, img=img, tip=tip, stat=stat)

INTRANET = [
    S("Entrá a la intranet", ["Abrí https://intranet.grupogea.la/ desde cualquier navegador."], "ban-04"),
    S("Ingresá con tu usuario", ["Completá tu usuario y contraseña."], "ban-04",
      "Si no podés ingresar, escribí a soporte@travelgea.la."),
]

GUIDES = [
    dict(
        id="banners", num="01", icon="banner", sim="banners",
        title="Banners", short="Armá y publicá los banners de tu web",
        lead="Cargá una oferta, elegí cómo se ve y publicala en tu web.",
        contact=("Consultas del Editor de Banners", CONTACT_MKT),
        topics=[
            dict(id="categorias", title="Cargar categorías", steps=[
                S("Primero las categorías", [
                    "Entrá a Sitio Web > Categorías.",
                    "Ordenan dónde se muestra cada banner en tu web.",
                    "Cargalas antes de empezar con los banners.",
                    "Por cada banner definís: destino o paquete, descripción, categoría, orden, fecha de inicio y de fin."], "ban-06"),
                S("Ubicá la categoría en tu web", [
                    "En la lista de categorías, tocá el pin verde de la fila: se abre una ventana con el nombre de la categoría.",
                    "Elegí el Formato en que se muestra (es obligatorio) y después la Sección de tu web donde va.",
                    "Tocá Guardar: la categoría queda en la lista de abajo, con su formato y su sección.",
                    "Con el interruptor Visible en home elegís si aparece en el inicio."], "ban-18"),
                S("Elegí los formatos", [
                    "Seleccioná los formatos que querés sumar a tu web.",
                    "Por defecto tenés: 2 banners ancho total, banner simple, carrusel de 4, carrusel de 3, galería de ofertas, banner hover x4 y video."], "ban-07"),
            ]),
            dict(id="nuevo", title="Crear un banner", steps=[
                S("Entrá a Nuevo banner", [
                    "En el menú lateral: Sitio Web > Editor de banners.",
                    "Elegí una categoría ya cargada y avanzá a la carga de datos."], "ban-09"),
                S("Elegí la plantilla", [
                    "Hay tres estilos: ficha clásica, vertical inmersivo y horizontal promocional.",
                    "Elegí la que más te guste: la vista previa se actualiza sola."], "ban-10"),
            ]),
            dict(id="armar", title="Armar el banner", steps=[
                S("Cargá los datos", [
                    "Escribí el título de tu paquete.",
                    "Completá hasta 3 tags (podés ocultar los que no quieras) y elegí sus colores.",
                    "Agregá los bullets de beneficios: son obligatorios y tienen un máximo de 36 caracteres; si te pasás, se cortan en el banner.",
                    "Indicá precio y detalle, la vigencia y el orden (el 1 se muestra primero)."], "ban-12"),
                S("Mirá cómo queda", [
                    "A medida que cargás, la vista previa muestra el diseño final.",
                    "Cada número coincide con el campo que completaste."], "ban-13"),
                S("Imagen, íconos y color", [
                    "Cargá la imagen que prefieras.",
                    "Elegí hasta 4 íconos, con o sin relleno.",
                    "Elegí el color de tus íconos."], "ban-14"),
                S("Relleno y degradé", [
                    "Íconos con relleno, si los querés más marcados.",
                    "Degradé oscuro sobre la imagen: usalo para resaltar la información."], "ban-15"),
            ]),
            dict(id="publicar", title="Guardar y publicar", steps=[
                S("Guardá y seguí", [
                    "Tocá Guardar publicación y continuar.",
                    "La intranet te lleva al contenido detallado de la publicación."], "ban-16"),
                S("Completá el contenido", [
                    "En la pestaña Descripción escribí el texto general: se puede dar formato (negrita, listas, enlaces).",
                    "Las demás pestañas (Imágenes, Itinerario, Incluye, No incluye, Hoteles, Tarifas, Salidas y Detalles) son opcionales: completá las que tengas.",
                    "Tocá Guardar contenido: vas a ver un aviso verde de que se guardó."]),
                S("Publicá", [
                    "Tocá Publicar: el botón pasa a Despublicar y tu banner ya está en tu web.",
                    "Para sacarlo de la web, tocá Despublicar."]),
            ]),
            dict(id="errores", title="Si algo no sale", steps=[
                S("Lo que más se repite", [
                    "Antes de publicar, tocá Guardar contenido y esperá el aviso verde.",
                    "Cada línea del bullet admite hasta 36 caracteres: si te pasás, acortala.",
                    "Elegí hasta 3 etiquetas por banner.",
                    "Para saber si está publicado, mirá el botón: si dice Despublicar, ya está en tu web."]),
            ]),
        ],
    ),
    dict(
        id="web", num="02", icon="web", sim="miweb",
        title="Mi web", short="Personalizá tu sitio: template, colores, textos",
        lead="Desde la intranet elegís el template, los colores, las imágenes, los textos y tus datos de contacto.",
        contact=("Consultas de GEA Templates", CONTACT_MKT),
        topics=[
            dict(id="ingreso", title="Entrar al personalizador", steps=[
                S("Entrá a la intranet", ["Ingresá a intranet.grupogea.la con tu usuario y contraseña."], "tpl-05",
                  "Si no podés ingresar, contactá a soporte@travelgea.la."),
                S("Sitio web > Personalizar", [
                    "En el menú lateral entrá a Sitio web > Personalizar.",
                    "Ahí están todas las secciones para editar tu web."], "tpl-06"),
            ]),
            dict(id="identidad", title="Identidad visual", steps=[
                S("Elegí tu template", [
                    "Tenés tres opciones: elegí la que mejor represente a tu agencia.",
                    "El template es el formato de tu sitio web."], "tpl-08"),
                S("Logo e imágenes", [
                    "Cargá tu logo en PNG.",
                    "Subí la imagen principal que más te guste.",
                    "Subí la misma u otra para quienes entren desde el celular."], "tpl-09"),
                S("Color y fondo", [
                    "Elegí el color de tu buscador.",
                    "Con la barra, oscurecé o aclará la imagen de fondo."], "tpl-10"),
            ]),
            dict(id="textos", title="Textos y buscadores", steps=[
                S("Título y descripción", [
                    "Agregá un título y una descripción sobre la imagen.",
                    "Elegí el color de los textos."], "tpl-12"),
                S("Ubicación del texto", [
                    "Centrado, a la izquierda o a la derecha: elegí dónde va."], "tpl-13"),
                S("Frase e íconos del buscador", [
                    "Sumá una frase breve en tu buscador.",
                    "Agregá íconos con texto: son cuatro opciones, tildá y destildá las que prefieras."], "tpl-14"),
                S("Elegí y ordená los buscadores", [
                    "Elegí cuál se muestra primero cuando alguien entra a tu sitio.",
                    "Tildá y destildá los que querés mantener y ordenalos con las flechitas."], "tpl-15",
                  "Para tener activos tus motores tenés que solicitarlo a soporte@travelgea.la."),
            ]),
            dict(id="contacto", title="Contacto y redes", steps=[
                S("Teléfono, mail y colores", [
                    "Activá o desactivá las opciones que necesitás.",
                    "Agregá tu teléfono y tu mail de contacto.",
                    "Elegí el color de los íconos y del texto."], "tpl-17"),
                S("Redes sociales", [
                    "Pegá la URL de tus redes en los campos.",
                    "Activá las que más usás: aparecen con sus íconos en tu web."], "tpl-18"),
            ]),
            dict(id="footer", title="Footer", steps=[
                S("Elegí su diseño", [
                    "Institucional: centrado y más visual.",
                    "Estándar: en dos columnas."], "tpl-20"),
                S("Sobre nosotros", [
                    "Elegí el color y el estilo del texto para contar más sobre tu negocio.",
                    "Agregá la dirección y el horario de atención."], "tpl-21"),
                S("Enlaces", [
                    "Tildá los enlaces que necesitás para tu web.",
                    "Sumá otros datos, como certificaciones o habilitaciones."], "tpl-22"),
                S("Logos y publicación", [
                    "Sumá los logos relacionados con tu agencia y redireccionalos a una URL.",
                    "Previsualizá tu página para revisar que esté todo como lo armaste.",
                    "¡Publicala y listo, ya queda activa!"], "tpl-23"),
            ]),
            dict(id="secciones", title="Secciones propias", steps=[
                S("Entrá a Secciones", [
                    "En el menú lateral: Sitio Web > Secciones.",
                    "Hay dos pestañas: Secciones Propias y Secciones Landing.",
                    "En la lista ves cada sección con su descripción, fechas de inicio y fin, ícono y tipo."]),
                S("Creá una sección propia", [
                    "Tocá Crear sección propia.",
                    "Elegí el Tipo de sección: Contenido HTML, Contenido URL o Contenido BANNER.",
                    "Escribí la descripción y las fechas Desde y Hasta.",
                    "Elegí un ícono de la lista (con otro clic lo sacás) y tocá Guardar."]),
            ]),
            dict(id="menu", title="Menú de tu web", steps=[
                S("Qué es", [
                    "En Sitio Web > Menú ves las secciones que forman el menú de tu web, con su orden.",
                    "Cada fila indica si es Interna, si es Default y si está Activa."]),
                S("Sumá una sección", [
                    "En la barra de arriba elegí la sección, escribí el orden y tildá Interna o Activo según corresponda.",
                    "Tocá el botón azul de guardar. Con el lápiz editás una fila y con el tacho la sacás."]),
            ]),
            dict(id="fee", title="Fee de aéreos", steps=[
                S("Mirá tus reglas", [
                    "En Sitio Web > Fee de aéreos ves las reglas que ya tenés.",
                    "Arriba aparece el proveedor (BSP) y el tipo de cambio del día.",
                    "Cada regla muestra tipo de vuelo, cabina, mínimo y máximo en USD y en ARS, y el porcentaje."]),
                S("Creá una regla", [
                    "Tocá Crear regla.",
                    "Elegí el Tipo de vuelo (Nacional o Internacional) y, si querés, la cabina: Económica, Económica Premium, Ejecutiva o Primera Clase.",
                    "Completá mínimo y máximo en USD si las necesitás, y el porcentaje (obligatorio).",
                    "Tocá Crear."]),
            ]),
            dict(id="medicion", title="Medición de visitas", steps=[
                S("Para qué sirve", [
                    "En Sitio Web > Configuración de métricas conectás las herramientas que miden qué hacen los visitantes de tu web.",
                    "Solo cargás identificadores: el sistema inserta el código en todas las páginas.",
                    "Lo recomendado es cargar Google Tag Manager y, en las otras dos herramientas, elegir «A través de GTM»."]),
                S("Evitá contar dos veces", [
                    "Usá una sola vía por herramienta: si cargás Analytics o el Píxel directo y además existe la misma etiqueta dentro de GTM, cada visita se cuenta dos veces.",
                    "En GTM va solo el ID (empieza con GTM-), no el bloque de código completo.",
                    "En Analytics 4 va el ID de medición (empieza con G-), no el ID de propiedad ni un código UA-."]),
            ]),
        ],
    ),
    dict(
        id="contenidos", num="03", icon="content", sim="contenidos",
        title="Contenidos", short="14 espacios para contar lo que te hace única",
        lead="Nuevos espacios de contenido para comunicar, destacar y compartir lo que hace única a tu agencia.",
        contact=("Consultas del Editor de contenidos", CONTACT_MKT),
        topics=[
            dict(id="editor", title="Cómo usar el editor", steps=[
                S("Armá tu contenido", [
                    "Nombrá y describí tu contenido: es solo de uso interno.",
                    "Elegí el color de acento y activá o desactivá las animaciones.",
                    "Activá o desactivá la visibilidad en tu web.",
                    "Elegí el tipo de contenido que más te guste y ¡a editar!"], "con-03"),
                S("Vista previa", [
                    "Alterná entre el editor y la vista previa, y entre escritorio y móvil.",
                    "Previsualizá el contenido en tu sitio web.",
                    "Usar contenido de ejemplo rellena con un ejemplo estándar."], "con-04",
                  "¡Ojo! El contenido de ejemplo reemplaza los cambios que hayas hecho."),
            ]),
            dict(id="tipos", title="Los 14 tipos", gallery=True, steps=[
                S("Cifras de impacto", ["Números que muestran tu experiencia."], "con-06"),
                S("Historia con acciones", ["Un título y tarjetas con ícono y enlace."], "con-07"),
                S("Zig-zag imagen y texto", ["Bloques de foto y texto que se alternan."], "con-08"),
                S("Banner de impacto", ["Imagen de fondo con tarjetas encima."], "con-09"),
                S("Equipo", ["Fotos y cargos de tu equipo."], "con-10"),
                S("Testimonios", ["Un carrusel con lo que dicen tus viajeros."], "con-11"),
                S("Grilla de servicios", ["Fotos con título y descripción."], "con-12"),
                S("Preguntas frecuentes", ["Respuestas que se despliegan al tocar."], "con-13"),
                S("Galería", ["Fotos en tira, con una portada."], "con-14"),
                S("Valores con íconos", ["Lo que hacés y lo que te mueve, con íconos."], "con-15"),
                S("Llamado destacado", ["Imagen, texto y un botón para que actúen."], "con-16"),
                S("Portada editorial", ["Título grande sobre una foto."], "con-17"),
                S("Destino destacado", ["Un destino con duración, precio y botón."], "con-18"),
                S("Mapa de destinos", ["Un mapa con puntos para tocar."], "con-19"),
            ]),
        ],
    ),
    dict(
        id="crm", num="04", icon="crm", sim="connect",
        title="GEA Connect", short="El CRM de Grupo GEA para tu agencia",
        lead="Gestioná oportunidades, clientes e itinerarios. Todo tu negocio, en un solo lugar.",
        contact=("Consultas de GEA Connect", CONTACT_CRM),
        topics=[
            dict(id="activar", title="Entrar", steps=[
                S("Qué es GEA Connect", [
                    "Es el CRM de Grupo GEA para agencias de viaje.",
                    "Desde ahí gestionás tus oportunidades, tu base de clientes y los itinerarios."], "crm-02"),
                S("Cómo se entra", [
                    "En el menú lateral de la intranet, tocá el botón GEA CONNECT, al final.",
                    "Se abre en una pestaña nueva, con tu mismo usuario."], "crm-03"),
            ]),
            dict(id="mapa", title="Menú y roles", steps=[
                S("El menú lateral", [
                    "Oportunidades, Mis tareas, Conversaciones, Clientes, Itinerarios, Grupos, Campañas y Configuración.",
                    "Conversaciones y Campañas funcionan con tu WhatsApp Business."], "crm-04"),
                S("Qué ve cada usuario", [
                    "Asesor: ve sus oportunidades y las que no tienen asesor, y puede tomar una.",
                    "Director: ve todas, asigna y reasigna, ve tareas de otros y maneja las Campañas."], "crm-05"),
            ]),
            dict(id="oport", title="Oportunidades", steps=[
                S("Tu tablero de ventas", [
                    "Creá una oportunidad con Nueva oportunidad.",
                    "Mirá los indicadores y filtrá por cliente, etapa, origen o asesor.",
                    "En Acciones: ver, editar, cambiar la etapa o reabrir una perdida."], "crm-08"),
                S("Cómo se crea", [
                    "Buscá el cliente por nombre, teléfono o email. Si no existe, primero creálo en Clientes.",
                    "Elegí el tipo (Venta o Soporte), cargá el título y el asesor asignado: son obligatorios.",
                    "Hacé clic en Crear oportunidad: entra en la etapa Nuevo."], "crm-09"),
                S("El detalle", [
                    "Reasigná el asesor o cambiá la etapa con los botones de arriba.",
                    "En las pestañas: Conversaciones, Historia, Tareas, Documentos y Notas.",
                    "A la derecha, el panel del cliente con sus datos y sus viajes."], "crm-10"),
                S("Las etapas", [
                    "Nuevo, Gestión IA y En proceso son automáticas; Cotizado, Ganado y Perdido las cambiás vos.",
                    "Para pasar a Cotizado o Ganado, antes tiene que estar En proceso.",
                    "Perdido pide el motivo; Descartado es para spam, pruebas o duplicados."], "crm-11"),
                S("Cambiar la etapa", [
                    "Con Cambiar etapa ves solo las etapas a las que se puede pasar.",
                    "Ganado pide el sub-estado: Previaje, En viaje o Viaje finalizado.",
                    "Para reabrir una perdida, usá el ícono verde: vuelve a En proceso."], "crm-12"),
            ]),
            dict(id="tareas", title="Tareas y notas", steps=[
                S("Creá una tarea", [
                    "En la oportunidad, pestaña Tareas > Nueva tarea (el título es obligatorio).",
                    "Elegí el vencimiento y el responsable, y hacé clic en Guardar."], "crm-14",
                  "No se pueden crear tareas en oportunidades ganadas o perdidas."),
                S("Mis tareas", [
                    "Aparecen agrupadas por urgencia: vencidas, hoy, esta semana y más adelante.",
                    "Tildá la casilla para marcarla hecha o usá la ✕ para cancelarla."], "crm-15"),
                S("Documentos y notas", [
                    "Documentos: subí PDF, JPG o PNG de hasta 10 MB.",
                    "Notas: son internas, nunca le llegan al cliente."], "crm-16",
                  "Las notas no se pueden editar ni borrar: revisalas antes de guardar."),
            ]),
            dict(id="clientes", title="Clientes", steps=[
                S("Tu base de datos", [
                    "Sumá un cliente a mano con Nuevo cliente y buscalo por nombre, teléfono o email.",
                    "Con los íconos hacés la carga masiva y descargás tu base cuando quieras."], "crm-18"),
                S("Carga manual", [
                    "Nombre, apellido y teléfono son obligatorios; el email es opcional.",
                    "Hacé clic en Crear."], "crm-19"),
                S("La ficha del cliente", [
                    "Se abre con el ojito de la lista. Arriba ves documento, email y celular.",
                    "Tildando IA desactivada, apagás la IA para ese cliente; en Desactivada hasta indicás hasta qué fecha.",
                    "Con el + de Grupos lo sumás a uno o más grupos.",
                    "Información básica reúne identificación, contacto, domicilio y hobbies.",
                    "Las otras pestañas son Información comercial, Pasaportes, Visas, Membresías, Oportunidades, Documentos, Personas asociadas, Notas y Campañas."], "crm-20"),
            ]),
            dict(id="itin", title="Itinerarios", steps=[
                S("El listado", [
                    "Creá uno con Nuevo itinerario y buscá por nombre, cliente o estado.",
                    "Estados: Pendiente, Completo, Publicado o Finalizado.",
                    "En cada fila: editar, ver (carga de vouchers), generar itinerario, descargar vouchers en PDF y eliminar; según el estado, algunos están deshabilitados."], "crm-22"),
                S("Cargá tus vouchers", [
                    "Con Subir voucher cargás vuelos, traslados, hoteles y más, de distintos proveedores.",
                    "Sin voucher, sumá el servicio a mano con Crear servicio.",
                    "La IA completa los datos de cada voucher: revisá el mapeo antes de guardar.",
                    "Nada se guarda hasta que hacés clic en Guardar. Después, Continuar.",
                    "Si el itinerario está publicado, no se pueden editar servicios: despublicalo desde Generar."], "crm-23"),
                S("Diseñalo y publicalo", [
                    "Elegí el color de marca y el diseño: Timeline, Timeline central, Mapa de ruta o Revista.",
                    "Con Ordenar servicios acomodás el orden del viaje.",
                    "Hacé clic en Publicar y copiá el enlace."], "crm-24",
                  "Antes de compartirlo, revisá los datos: algunos textos se generan con IA."),
                S("Compartilo con tu cliente", [
                    "Mandale el enlace: entra con su número de documento.",
                    "Ve el itinerario completo y puede descargar cada voucher por separado."], "crm-25",
                  "Compartí el enlace, no el PDF: el PDF descargado no incluye los vouchers vinculados."),
            ]),
            dict(id="grupos", title="Grupos", steps=[
                S("Tus segmentos", [
                    "Creá un grupo con Nuevo grupo y mirá cuántos clientes tiene cada uno.",
                    "Un cliente puede estar en varios grupos."], "crm-27"),
                S("Armá uno nuevo", [
                    "Escribí el nombre, buscá los clientes y tildalos.",
                    "Con Asociar o Desasociar sumás o sacás clientes. Después, Confirmar selección."], "crm-28",
                  "Completalo de corrido: si queda abierto unos segundos sin actividad, se puede vaciar."),
            ]),
            dict(id="config", title="Configuración e IA", steps=[
                S("Tres pestañas", [
                    "Horarios de atención, zona horaria y mensaje fuera de horario.",
                    "Campañas: activación del módulo, precio y límites de envío.",
                    "Configuración de la IA: nombre, personalidad y qué puede cotizar."], "crm-30"),
                S("Sumá Conversaciones y Campañas", [
                    "Con la IA vinculada a tu WhatsApp sumás Conversaciones y Campañas.",
                    "Necesitás una línea nueva con abono fijo de Claro, sin activar en WhatsApp.",
                    "Necesitás ser administrador del perfil comercial de Meta, ya verificado."], "crm-31",
                  "Te recomendamos usar primero el CRM. Con todo listo, escribí a connect@grupogea.la."),
                S("Verificá tu perfil de Meta", [
                    "Entrá a business.facebook.com con el usuario que administra el negocio.",
                    "En Información del negocio mirá el Estado de verificación.",
                    "Si dice No verificado, hacé clic en Iniciar verificación."], "crm-33"),
            ]),
        ],
    ),
    dict(
        id="seguro", num="05", icon="shield",
        title="Seguro", short="Tu respaldo si un mayorista deja de operar",
        lead="Beneficio exclusivo de la red GEA: seguro por incumplimiento de operación mayorista. Vigencia 2026/27.",
        contact=None,
        topics=[
            dict(id="que-es", title="Qué es y cuánto cubre", steps=[
                S("Respaldo económico para tu agencia", [
                    "Es un beneficio exclusivo para las agencias asociadas a Grupo GEA.",
                    "Lo da Galicia Seguros, con una póliza de Responsabilidad Civil Profesional.",
                    "Cubre hasta USD 2.500.000 por evento y agregado anual de la póliza."],
                  tip="Información general, sujeta a condiciones y validación de cobertura.",
                  stat=("USD 2.500.000", "suma asegurada por evento y agregado anual")),
                S("Está incluido en tu cuota", [
                    "No tiene costo adicional: ya forma parte de la cuota de Grupo GEA.",
                    "Vigencia 2026/27, exclusivo para la red GEA."],
                  stat=("Sin costo", "incluido en tu cuota de Grupo GEA")),
            ]),
            dict(id="alcance", title="Qué cubre y qué no", steps=[
                S("Operadores mayoristas", [
                    "Cubre operaciones con mayoristas asociados a GEA ante el cese de su actividad.",
                    "Aplica a proveedores registrados en la República Argentina."],
                  tip="El alcance específico está sujeto a confirmación de la aseguradora.",
                  stat=("Mayoristas", "asociados a GEA, ante el cese de su actividad")),
                S("Lo que no incluye", [
                    "No incluye consolidación aérea.",
                    "No incluye seguros de asistencia al viajero."],
                  stat=("Ojo", "aéreo consolidado y asistencia al viajero quedan afuera")),
            ]),
            dict(id="reclamo", title="Si tengo un reclamo", steps=[
                S("Avisá de inmediato a Grupo GEA", [
                    "Ante un posible reclamo, informá de inmediato a Grupo GEA.",
                    "Tené a mano las facturas de los mayoristas con acuerdo con el grupo y constituidos en Argentina.",
                    "Sumá los comprobantes de pago: recibos, transferencias y detalle de importes abonados.",
                    "Sumá las confirmaciones de reservas y servicios pendientes de prestación."],
                  tip="Información general sujeta a condiciones y validación de cobertura.",
                  stat=("3 documentos", "facturas, comprobantes de pago y servicios contratados")),
            ]),
        ],
    ),
]

SHORTCUTS = [
    ("Entrar a la intranet", "intranet", None),
    ("Armar un banner", "banners", "armar"),
    ("Publicar un banner", "banners", "publicar"),
    ("Cambiar mi logo", "web", "identidad"),
    ("Cargar teléfono y redes", "web", "contacto"),
    ("Diseñar el footer", "web", "footer"),
    ("Sumar contenido a mi web", "contenidos", "tipos"),
    ("Crear una oportunidad", "crm", "oport"),
    ("Armar un itinerario", "crm", "itin"),
    ("Entrar a GEA Connect", "crm", "activar"),
    ("Ver el seguro de la red", "seguro", "que-es"),
]

ROTATING = ["armar un banner", "cambiar tu logo", "cargar tus redes", "crear una oportunidad",
            "armar un itinerario", "diseñar tu footer", "ver tu seguro"]


# Fichas de ejecutivos (solo datos confirmados por Nico). foto: archivo en assets/img o "" (muestra iniciales).
EXECUTIVES = [
    dict(n="Daiana Meneguzzi", mail="daianameneguzzi@grupogea.la", tel="5491131402456", foto="exec-daiana-meneguzzi.webp"),
    dict(n="Reinaldo Giraudo", mail="reinaldogiraudo@grupogea.la", tel="5493518000416", foto="exec-reinaldo-giraudo.webp"),
    dict(n="Gabriela Granero", mail="gabrielagranero@grupogea.la", tel="5493518000486", foto=""),
    dict(n="Daniel Ciccioli", mail="danielciccioli@grupogea.la", tel="5492995685555", foto="exec-daniel-ciccioli.webp"),
    dict(n="Carolina Martinez", mail="carolinamartinez@grupogea.la", tel="5491127976866", foto="exec-carolina-martinez.webp"),
    dict(n="Ayrton Goniat", mail="ayrtongoniat@grupogea.la", tel="5493417831863", foto="exec-ayrton-goniat.webp"),
    dict(n="Thiago Rojas", mail="thiagorojas@grupogea.la", tel="5491178903183", foto="exec-thiago-rojas.webp"),
    dict(n="Gonzalo Viduido", mail="gonzaloviduido@grupogea.la", tel="5491178921977", foto="exec-gonzalo-viduido.webp"),
    dict(n="Nicolás Gómez", mail="nicolasgomez@grupogea.la", tel="5491157222115", foto="exec-nicolas-gomez.webp"),
]
