
import React, { useState, ReactNode } from 'react';
import { BookOpenIcon, ChevronDownIcon } from './Icons';

interface AccordionItemProps {
    title: string;
    children: ReactNode;
    isOpen: boolean;
    setIsOpen: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, children, isOpen, setIsOpen }) => (
    <div className="border-b">
        <button
            onClick={setIsOpen}
            className="w-full text-left p-4 focus:outline-none"
        >
            <div className="flex justify-between items-center">
                <h4 className="text-lg font-semibold text-gray-800">{title}</h4>
                <ChevronDownIcon className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </div>
        </button>
        {isOpen && (
            <div className="p-4 bg-gray-50/50 text-gray-700 space-y-4 prose max-w-none">
                {children}
            </div>
        )}
    </div>
);


const Clase1 = () => (
    <>
        <h5 className="font-bold">Tema Central:</h5>
        <p>Diferenciar el fruto espiritual genuino, que nace de una relación con Cristo, de las imitaciones superficiales que ofrece el mundo y nuestra propia carne.</p>
        
        <h5 className="font-bold">I. Introducción Impactante (15 minutos)</h5>
        <h6>Gancho Inicial (5 min):</h6>
        <p>Proyectar un video corto (60-90 segundos) estilo "Instagram vs. Realidad", mostrando el contraste entre la foto perfecta y el caótico detrás de cámaras.</p>
        <h6>Pregunta Disparadora (5 min):</h6>
        <p>"Vivimos en un mundo obsesionado con la imagen, con los filtros, con mostrar una versión 'perfecta' de nosotros. Pero, ¿qué pasa cuando aplicamos esos mismos filtros a nuestra vida espiritual? ¿Cómo podemos saber si nuestro 'amor', nuestra 'paciencia' o nuestra 'alegría' son de verdad o solo una buena foto para Instagram? En definitiva, ¿cómo distinguimos lo auténtico de lo falso en nuestra fe?"</p>
        <h6>Conexión Bíblica (5 min):</h6>
        <blockquote className="border-l-4 border-gray-300 pl-4 italic">"Jesús ya nos advirtió sobre esto hace 2000 años. Él no estaba preocupado por los filtros de Instagram, pero sí por los filtros del corazón. En <strong>Mateo 7:17-20</strong>, dijo: 'Así, todo buen árbol da buenos frutos, pero el árbol malo da frutos malos... Así que, por sus frutos los conoceréis'. Hoy vamos a aprender a ser 'inspectores de frutos', empezando por el nuestro."</blockquote>
        
        <h5 className="font-bold">II. Desarrollo Teórico-Práctico (40 minutos)</h5>
        <h6>Análisis de Gálatas 5:16-26 (15 min):</h6>
        <p>Presentar una diapositiva con dos columnas claras: "Obras de la Carne" (v. 19-21) y "Fruto del Espíritu" (v. 22-23). Explicar que no es una lucha de "portarse bien vs. portarse mal", sino de qué fuente estamos permitiendo que nos dirija.</p>
        <blockquote className="border-l-4 border-gray-300 pl-4 italic">"No puedes tener las dos como predeterminadas. Pablo nos dice en el versículo 16: 'Andad en el Espíritu, y no satisfagáis los deseos de la carne'."</blockquote>
        
        <h6>Tres Características del Fruto Auténtico (15 min):</h6>
        <ul className="list-disc pl-5">
            <li><strong>Es Sobrenatural:</strong> No es el resultado de tu personalidad. Es la vida de Cristo manifestándose a través de ti. <span className="font-semibold block">Juan 15:5 - "Separados de mí, nada podéis hacer".</span></li>
            <li><strong>Es Integral (o unificado):</strong> La Biblia dice "el fruto" (singular), no "los frutos" (plural). Todas las virtudes crecen juntas desde la misma rama.</li>
            <li><strong>Es Progresivo:</strong> Es un proceso de crecimiento. La trayectoria general es de un crecimiento continuo. <span className="font-semibold block">Filipenses 1:6 - "El que comenzó en vosotros la buena obra, la perfeccionará hasta el día de Jesucristo".</span></li>
        </ul>

        <h5 className="font-bold">III. Taller Práctico: "Detectives del Fruto Auténtico" (20 minutos)</h5>
        <p>Dividir en grupos y discutir casos prácticos para identificar el fruto auténtico versus el esfuerzo humano.</p>
        
        <h5 className="font-bold">IV. Cierre y Aplicación (15 minutos)</h5>
        <p>Terminar con un testimonio, un tiempo de compromiso personal y una oración final para cultivar un fruto auténtico.</p>
    </>
);

const Clase2 = () => (
    <>
        <h5 className="font-bold">Tema Central:</h5>
        <p>Identificar y comprometerse con las disciplinas espirituales prácticas que crean el ambiente correcto para que el Fruto del Espíritu crezca y madure en nuestras vidas.</p>
        
        <h5 className="font-bold">I. Introducción Creativa (15 minutos)</h5>
        <h6>Dinámica Interactiva: "Mi Árbol Espiritual"</h6>
        <p>Evaluar de forma anónima y personal nuestro propio "árbol" espiritual: raíces (conexión con Dios), tronco (alimento de la Palabra), ramas (hábitos a podar) y fruto (visibilidad del Fruto del Espíritu).</p>
        <h6>Versículo Clave:</h6>
        <blockquote className="border-l-4 border-gray-300 pl-4 italic"><strong>Juan 15:4-5:</strong> 'Permaneced en mí, y yo en vosotros. Como el pámpano no puede llevar fruto por sí mismo, si no permanece en la vid, así tampoco vosotros, si no permanecéis en mí... el que permanece en mí, y yo en él, éste lleva mucho fruto".</blockquote>
        
        <h5 className="font-bold">II. Los 4 Hábitos Esenciales (45 minutos)</h5>
        <ol className="list-decimal pl-5 space-y-2">
            <li><strong>Conexión Radical: La Oración (10 min):</strong> No es una lista de pedidos, es la respiración de nuestra relación con Dios.</li>
            <li><strong>Alimentación Sana: La Palabra (10 min):</strong> La Biblia es el alimento espiritual que nos fortalece y nos transforma. Usar métodos como S.O.A.P. y videos de The Bible Project.</li>
            <li><strong>Poda Necesaria: La Disciplina (10 min):</strong> Implica quitar intencionalmente lo que nos aleja de Dios y nos impide dar fruto. Identificar obstáculos y tener "accountability partners".</li>
            <li><strong>Ambiente Saludable: La Comunidad y el Servicio (15 min):</strong> Los árboles crecen mejor en un bosque. Necesitamos a otros para crecer. El servicio nos saca de nosotros mismos.</li>
        </ol>

        <h5 className="font-bold">III. Taller de Implementación (25 minutos)</h5>
        <p>Dividir el salón en 4 estaciones rotativas: Oración (usando A.C.A.S.), Palabra (usando S.O.A.P.), Comunidad y Servicio.</p>

        <h5 className="font-bold">IV. Cierre de la Serie (15 minutos)</h5>
        <p>Concluir con una ceremonia simbólica (entregando una semilla como recordatorio), un compromiso grupal y una oración de commissioning.</p>
    </>
);

export const Teaching: React.FC = () => {
    const [openAccordion, setOpenAccordion] = useState<number | null>(null);

    const handleAccordionToggle = (index: number) => {
        setOpenAccordion(openAccordion === index ? null : index);
    };

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
            <h3 className="text-2xl font-bold font-display text-[#2F4F4F] flex items-center space-x-2 mb-4">
                <BookOpenIcon className="w-7 h-7" />
                <span>Material de Enseñanza</span>
            </h3>
            <div className="border rounded-md">
                <AccordionItem
                    title="Clase 1: El Fruto Auténtico: Más Allá de las Apariencias"
                    isOpen={openAccordion === 0}
                    setIsOpen={() => handleAccordionToggle(0)}
                >
                   <Clase1 />
                </AccordionItem>
                <AccordionItem
                    title="Clase 2: Cultivando el Jardín Interior: Hábitos para un Fruto Duradero"
                    isOpen={openAccordion === 1}
                    setIsOpen={() => handleAccordionToggle(1)}
                >
                    <Clase2 />
                </AccordionItem>
            </div>
        </div>
    );
};
