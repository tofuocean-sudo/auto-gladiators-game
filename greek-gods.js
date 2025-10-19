export const GREEK_GODS = [
    'Zeus', 'Hera', 'Poseidon', 'Demeter', 'Athena', 'Apollo',
    'Artemis', 'Ares', 'Hephaestus', 'Aphrodite', 'Hermes', 'Dionysus',
    
    'Kronos', 'Rhea', 'Oceanus', 'Tethys', 'Hyperion', 'Theia',
    'Coeus', 'Phoebe', 'Mnemosyne', 'Themis', 'Iapetus', 'Prometheus',
    
    'Hades', 'Persephone', 'Hestia', 'Hecate', 'Pan', 'Nike',
    'Helios', 'Selene', 'Eos', 'Nyx', 'Erebus', 'Thanatos',
    'Hypnos', 'Morpheus', 'Nemesis', 'Tyche', 'Iris', 'Eris',
    
    'Atlas', 'Achilles', 'Odysseus', 'Heracles', 'Perseus', 'Theseus',
    'Jason', 'Orpheus', 'Asclepius', 'Triton', 'Nereus', 'Proteus'
];

export function getRandomGodName() {
    const usedNames = new Set();
    
    return function() {
        const availableNames = GREEK_GODS.filter(name => !usedNames.has(name));
        
        if (availableNames.length === 0) {
            usedNames.clear();
            return GREEK_GODS[Math.floor(Math.random() * GREEK_GODS.length)];
        }
        
        const name = availableNames[Math.floor(Math.random() * availableNames.length)];
        usedNames.add(name);
        return name;
    };
}
