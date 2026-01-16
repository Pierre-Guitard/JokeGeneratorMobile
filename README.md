NOTE IMPORTANTE: SI VOUS TESTEZ LA VERSION WEB, LE CALL API NE FONCTIONNE PAS SUR WEB A CAUSE DU CORS, MAIS TOUT FONCTIONNE CORRECTEMENT SUR TELEPHONE

# Theme de l'application :

  L'application que j'ai créer s'appelle Joke Generator, l'idée est d'avoir une application mobile permettant soit de générer des blagues aléatoirement, soit de les creer soit-même et de pouvoir les stocker et les centraliser au meme endroit, afin de pouvoir briller en société.


 # Presentation globale de l'application: 

  L'application propose 3 écrans: 

**L'écran de generation de blague**
  -(tout automatisé via un call API. Ici, le but est de pouvoir générer une blague, sans inspiration particuliere. L'utilsateur peut en générer autant de fois qu'il le souhaite jusqu'a en trouver une qui selon lui est drôle. Il peut ensuite déçider de la sauvegarder, afin d'accéder à l'écran listant les différentes blagues sauvegardées.
  (lien de l'API: (https://github.com/15Dkatz/official_joke_api?tab=readme-ov-file)))

**L'écran de la liste des blagues sauvegardées**
  -Ici, l'utilisateur retrouve les blagues qu'il a deja sauvegardées, soit en les generants complement via l'écran vu avant, soit l'écran de création de blague manuel. La sauvegarde des blagues au redemarrage de l'application se fait via asyncStorage, permettant d'optimiser les performances de l'app, tout en permettant de persister les données. L'écran permet aussi la suppression de blague si souhaité.

  
**L'écran de création des blagues manuelles**
  -si l'utilisateur le souhaite, il peut creer manuellement une blague en trouvant lui meme un accroche et une chute. Par le biais d'un formulaire, la blague peut etre ensuite enregistrer et ajouter à la liste de blagues de l'écran précédent.


# Choix technique
  -L'application a été créer via expo pour plus de simplicité. à l'aide react native web, j'ai pu voir l'avancé de mon application dans le navigateur web (du moins concernant toutes les fonctionnalités hormis le call API bloqué a cause du CORS), sans regarder mon téléphone continuellement. 

  -Divers dossier ont étés créer et organiser de façon a avoir une architecture simple et lisible:
  
  -components: contient les composants reutilisable de l'application ou bien les morceaux de code a refactoriser en les mettant a un autre endroit pour racourcir le nombre de ligne.

  -screens: Contient les  écrans (correspondant aux "pages" de react classique). 

  -services: contient les fichiers relatifs au setup des calls API et de la mise en place d'asyncStorage. Les différentes méthodes et fonctions sont ensuite appeler au seins des differents ecrans quand nécéssaire.

-La navigation a quant a elle été mise en place a l'aide de NavigationContainer et createNativeStackNavigator, setup dans le fichier app.js étant le point d'entrée de notre application, c'est ici que j'ai mis en place l'equivalence du "Router" de react native, en spécifiant les différents écrans existant, et en leurs spécifiant les props que je souhaitais leurs passer. "...props" permet d'envoyer par defaut navigation et routes aux différents screens, pour leurs permettre de mettre en place la navigation et le passage de données. Les autres sont des props customs, a savoir mon create et mon delete de joke, que j'ai defini ici, tout comme le state global de mes jokes, ainsi que mes hooks de useEffect, pour charger les jokes à l'aide de asyncStorage, et aussi les sauvegardés dans asyncStorage une fois enregistrer.


# Commande pour lancer le projet: 

**si lancement dans le web souhaité:**
  npx expo install react-dom react-native-web

**Pour installer async storage:**  
  npx expo install @react-native-async-storage/async-storage

**Pour lancer le projet:**
  npx expo start