export default function ApplicationLogo(props) {
    return (
        <svg {...props} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            {/* Cercle de base avec dégradé de bleu */}
            <defs>
                <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: "#1E3A8A", stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: "#3B82F6", stopOpacity: 1 }} />
                </linearGradient>
            </defs>

            <circle cx="50" cy="50" r="45" stroke="black" strokeWidth="2" fill="url(#blueGradient)" />

            {/* Symbole simple représentant une "flèche" ou un mouvement de transaction */}
            <polygon
                points="50,15 55,25 45,25"
                fill="white"
            />
            <line
                x1="50"
                y1="50"
                x2="50"
                y2="80"
                stroke="white"
                strokeWidth="2"
            />
            <line
                x1="50"
                y1="80"
                x2="40"
                y2="70"
                stroke="white"
                strokeWidth="2"
            />
            <line
                x1="50"
                y1="80"
                x2="60"
                y2="70"
                stroke="white"
                strokeWidth="2"
            />
        </svg>
    );
}
