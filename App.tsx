
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  StatusBar,
  Pressable,
} from 'react-native';

type Categorie = 'Cours' | 'Transport' | 'Vie';

type Depense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: Categorie;
  validee: boolean;
};

export default function App() {
  const [libelle, setLibelle] = useState('');
  const [montant, setMontant] = useState('');
  const [categorie, setCategorie] = useState<Categorie>('Cours');
  const [erreur, setErreur] = useState('');
  const [idModification, setIdModification] = useState<number | null>(null);
 const [filtre, setFiltre] = useState<'Toutes' | 'En attente'>('Toutes');
  const [depenses, setDepenses] = useState<Depense[]>([
    { id: 1, libelle: 'Cahier', montant: 35, categorie: 'Cours', validee: true },
    { id: 2, libelle: 'Transport', montant: 20, categorie: 'Transport', validee: false },
    { id: 3, libelle: 'Livre', montant: 120, categorie: 'Cours', validee: true },
    { id: 4, libelle: 'Café', montant: 15, categorie: 'Vie', validee: false },
  ]);

  const [prochainId, setProchainId] = useState(5);

  // Vérifier les informations saisies
  const verifierSaisie = (): number | null => {
    const nom = libelle.trim();

    if (nom === '') {
      setErreur('Veuillez saisir un libellé.');
      return null;
    }

    const valeurTexte = montant.trim().replace(',', '.');

    if (valeurTexte === '') {
      setErreur('Veuillez saisir un montant.');
      return null;
    }

    if (!/^\d+(\.\d{1,2})?$/.test(valeurTexte)) {
      setErreur('Montant invalide : maximum deux décimales.');
      return null;
    }

    const valeur = Number(valeurTexte);

    if (valeur <= 0) {
      setErreur('Le montant doit être supérieur à zéro.');
      return null;
    }

    setErreur('');
    return valeur;
  };

  // Ajouter une nouvelle dépense
  const ajouterDepense = () => {
  const resultat = verifierSaisie();

  if (resultat === null) {
    return;
  }

  if (idModification !== null) {
   
    setDepenses(avant =>
      avant.map(depense =>
        depense.id === idModification
          ? {
              ...depense,
              libelle: libelle.trim(),
              montant: resultat,
              categorie: categorie,
            }
          : depense
      )
    );
  } else {
    
    const nouvelleDepense: Depense = {
      id: prochainId,
      libelle: libelle.trim(),
      montant: resultat,
      categorie: categorie,
      validee: false,
    };

    setDepenses(avant => [...avant, nouvelleDepense]);
    setProchainId(avant => avant + 1);
  }

 
  setLibelle('');
  setMontant('');
  setCategorie('Cours');
  setErreur('');
  setIdModification(null);
};
// Annuler la modification
const annulerModification = () => {
  setLibelle('');
  setMontant('');
  setCategorie('Cours');
  setIdModification(null);
  setErreur('');
};
  
    const changerStatut = (id: number) => {
  setDepenses(avant =>
    avant.map(depense =>
      depense.id === id
        ? { ...depense, validee: !depense.validee }
        : depense
    )
  );
};

const supprimerDepense = (id: number) => {
  setDepenses(avant =>
    avant.filter(depense => depense.id !== id)
  );

  
  if (idModification === id) {
    setLibelle('');
    setMontant('');
    setCategorie('Cours');
    setIdModification(null);
    setErreur('');
  }
};
   // Filtrer les dépenses affichées
const depensesAffichees =
  filtre === 'Toutes'
    ? depenses
    : depenses.filter(depense => !depense.validee);
  // Calcul des statistiques
  const nombreDepenses = depenses.length;

  const montantTotal = depenses.reduce(
    (total, depense) => total + depense.montant,
    0
  );

  const montantValide = depenses
    .filter(depense => depense.validee)
    .reduce((total, depense) => total + depense.montant, 0);

  const montantEnAttente = depenses
    .filter(depense => !depense.validee)
    .reduce((total, depense) => total + depense.montant, 0);

  const budgetRestant = 200 - montantTotal;

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>CampusBudget</Text>
      <Text style={styles.subtitle}>Mes dépenses étudiantes</Text>

      {/* Formulaire */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Libellé"
          value={libelle}
          onChangeText={setLibelle}
        />

        <TextInput
          style={styles.input}
          placeholder="Montant en MAD"
          keyboardType="decimal-pad"
          value={montant}
          onChangeText={setMontant}
        />

        {erreur !== '' && (
          <Text style={styles.error}>
            {erreur}
          </Text>
        )}

        <Text style={styles.label}>Catégorie :</Text>

        <View style={styles.categories}>
          {(['Cours', 'Transport', 'Vie'] as Categorie[]).map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setCategorie(cat)}
              style={[
                styles.categoryButton,
                categorie === cat && styles.categorySelected,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  categorie === cat && styles.categoryTextSelected,
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </View>

        <Pressable
             style={styles.button}
             onPress={ajouterDepense}
        >
        <Text style={styles.buttonText}>
             {idModification !== null ? 'Enregistrer' : 'Ajouter'}
         </Text>
         </Pressable>
        
         {idModification !== null && (
  <Pressable
    style={styles.deleteButton}
    onPress={annulerModification}>
    <Text style={styles.buttonText}>Annuler</Text>
  </Pressable>     
)}
      </View>

      {/* Statistiques */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>Statistiques</Text>

        <Text style={styles.statsText}>
          Nombre de dépenses : {nombreDepenses}
        </Text>

        <Text style={styles.statsText}>
          Montant total : {montantTotal} MAD
        </Text>

        <Text style={styles.statsText}>
          Montant validé : {montantValide} MAD
        </Text>

        <Text style={styles.statsText}>
          Montant en attente : {montantEnAttente} MAD
        </Text>

        {budgetRestant >= 0 ? (
          <Text style={styles.budgetText}>
            Budget restant : {budgetRestant} MAD
          </Text>
        ) : (
          <Text style={styles.budgetExceeded}>
            Budget dépassé de {Math.abs(budgetRestant)} MAD
          </Text>
        )}
      </View>

      {/* Liste des dépenses */}
      <Text style={styles.sectionTitle}>Mes dépenses</Text>
       
<View style={styles.categories}>
  <Pressable
    style={[
      styles.categoryButton,
      filtre === 'Toutes' && styles.categorySelected,
    ]}
    onPress={() => setFiltre('Toutes')}
  >
    <Text style={[
      styles.categoryText,
      filtre === 'Toutes' && styles.categoryTextSelected,
    ]}>
      Toutes
    </Text>
  </Pressable>

  <Pressable
    style={[
      styles.categoryButton,
      filtre === 'En attente' && styles.categorySelected,
    ]}
    onPress={() => setFiltre('En attente')}
  >
    <Text style={[
      styles.categoryText,
      filtre === 'En attente' && styles.categoryTextSelected,
    ]}>
      En attente
    </Text>
  </Pressable>
</View>

     {depensesAffichees.length === 0 ? (
  <Text style={styles.info}>
    Aucune dépense pour le moment.
  </Text>) : (
  depensesAffichees.map((depense) => (
    <View style={styles.card} key={depense.id}>
      <Text style={styles.name}>
        {depense.libelle} : {depense.montant} MAD
      </Text>

      <Text style={styles.info}>
        {depense.categorie} | {depense.validee ? 'Validée' : 'En attente'}
      </Text>
       <Pressable
           style={styles.button}
            onPress={() => {
                setLibelle(depense.libelle);
                setMontant(String(depense.montant));
               setCategorie(depense.categorie);
              setIdModification(depense.id);
             setErreur('');
          }}
        >
        <Text style={styles.buttonText}>Modifier</Text>
        </Pressable>
      <Pressable
        style={styles.button}
        onPress={() => changerStatut(depense.id)}
      >
        <Text style={styles.buttonText}>
          {depense.validee ? 'Remettre en attente' : 'Valider'}
        </Text>
      </Pressable>

      <Pressable
        style={styles.deleteButton}
        onPress={() => supprimerDepense(depense.id)}
      >
        <Text style={styles.buttonText}>Supprimer</Text>
      </Pressable>
    </View>
  ))
)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4FA',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#123B75',
    textAlign: 'center',
    marginTop: 40,
  },

  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 25,
  },

  form: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCD6E5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#F9FAFC',
  },

  error: {
    color: 'red',
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#123B75',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#123B75',
    marginBottom: 12,
  },

  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#123B75',
  },

  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
  },

  info: {
    color: '#666',
    marginTop: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  categoryButton: {
    borderWidth: 1,
    borderColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },

  categorySelected: {
    backgroundColor: '#2563eb',
  },

  categoryText: {
    color: '#2563eb',
    fontWeight: 'bold',
  },

  categoryTextSelected: {
    color: 'white',
  },

  statsContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2563eb',
  },

  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#123B75',
    marginBottom: 12,
  },

  statsText: {
    fontSize: 15,
    color: '#444',
    marginBottom: 8,
  },

  budgetText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#15803d',
  },

  budgetExceeded: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  deleteButton: {
  backgroundColor: '#dc2626',
  padding: 12,
  borderRadius: 8,
  alignItems: 'center',
  marginTop: 8,
},
});

