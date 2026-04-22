/**
 * ══════════════════════════════════════════════════
 * AlgoMaster Pro — Base de données de questions QCM
 * Fidèle au contenu des cours PDF
 * difficulty: "facile" | "moyen" | "difficile"
 * ══════════════════════════════════════════════════
 */
const questionsDB = [
  {
    "id": 1,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Selon le cours, qu'est-ce qu'un tableau en C ?",
    "options": [
      "Un ensemble de variables de types différents",
      "Un bloc de mémoire contigu contenant des éléments du même type",
      "Une liste chaînée d'éléments",
      "Un fichier de données en mémoire"
    ],
    "answer": 1,
    "explanation": "Le cours définit : « Un tableau est un bloc de mémoire contigu contenant des éléments du même type. »"
  },
  {
    "id": 2,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Quelle est la syntaxe de déclaration d'un tableau selon le cours ?",
    "options": [
      "Type Nom(capacite);",
      "Nom Type[capacite];",
      "Type_des_elements Nomtableau [capacite] ;",
      "Type[capacite] Nom;"
    ],
    "answer": 2,
    "explanation": "Le cours indique : « Type_des_elements Nomtableau [capacite] ; »"
  },
  {
    "id": 3,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Selon le cours, dans 'int tab[5] = {1, 2};', à quoi sont initialisés les éléments non spécifiés ?",
    "options": [
      "À des valeurs aléatoires",
      "À -1",
      "À 0",
      "À la dernière valeur spécifiée (2)"
    ],
    "answer": 2,
    "explanation": "Le cours précise : « Les autres éléments seront initialisés à 0. »"
  },
  {
    "id": 4,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Selon le cours, dans 'int tab[] = {10, 20, 30};', qui calcule la taille du tableau ?",
    "options": [
      "Le programmeur doit la spécifier",
      "Le compilateur calcule la taille (ici 3)",
      "La fonction sizeof()",
      "Le système d'exploitation"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « Le compilateur calcule la taille (ici 3). »"
  },
  {
    "id": 5,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Selon le cours, par convention, à quel indice se trouve la première zone mémoire d'un tableau ?",
    "options": [
      "1",
      "0",
      "-1",
      "La taille du tableau"
    ],
    "answer": 1,
    "explanation": "Le cours précise : « Par convention la première zone mémoire se trouve à l'indice 0. »"
  },
  {
    "id": 6,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Selon le cours, quelle boucle est la mieux adaptée pour parcourir un tableau à une dimension ?",
    "options": [
      "while",
      "do...while",
      "for",
      "foreach"
    ],
    "answer": 2,
    "explanation": "Le cours indique : « la boucle la mieux adapter est la boucle for »."
  },
  {
    "id": 7,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Selon le cours, pour un tableau de nb éléments, quel est l'indice de la dernière cellule ?",
    "options": [
      "nb",
      "nb + 1",
      "nb - 1",
      "0"
    ],
    "answer": 2,
    "explanation": "Le cours avertit : « pour un tableau de nb éléments la dernière cellule aura pour indice nb – 1. »"
  },
  {
    "id": 8,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Selon le cours, comment libérer l'emplacement mémoire d'un tableau dynamique ?",
    "options": [
      "delete(tab);",
      "clear(tab);",
      "free(nom_du_tableau);",
      "release(tab);"
    ],
    "answer": 2,
    "explanation": "Le cours donne la syntaxe : « free(nom_du_tableau); »"
  },
  {
    "id": 9,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Selon le cours, quelle est la déclaration d'un tableau 2D ?",
    "options": [
      "Type Nom[capacite1, capacite2];",
      "Type Nom[capacite1][capacite2];",
      "Type Nom{capacite1}{capacite2};",
      "Type[capacite1][capacite2] Nom;"
    ],
    "answer": 1,
    "explanation": "Le cours donne : « Type_des_elements Nomtableau [capacite1] [capacite2] ; »"
  },
  {
    "id": 10,
    "module": "tableaux",
    "difficulty": "facile",
    "question": "Selon le cours, que signifie 'int tab[5][3];' ?",
    "options": [
      "Un tableau de 8 éléments",
      "Un tableau de 5 cellules où chaque cellule contient un tableau de 3 entiers",
      "Un tableau de 3 cellules contenant chacune 5 entiers",
      "Un tableau tridimensionnel"
    ],
    "answer": 1,
    "explanation": "Le cours explique : « déclare un tableau de 5 cellules nommé tab où chaque cellule contient un tableau 3 entiers. »"
  },
  {
    "id": 11,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, comment obtenir le nombre d'éléments d'un tableau ?",
    "options": [
      "tab.length",
      "sizeof(tab)",
      "sizeof(tab) / sizeof(tab[0])",
      "count(tab)"
    ],
    "answer": 2,
    "explanation": "Le cours donne la formule : « sizeof(tab) / sizeof(tab[0]) »"
  },
  {
    "id": 12,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, cette formule de taille fonctionne uniquement :",
    "options": [
      "Dans n'importe quel fichier",
      "Dans le même scope",
      "Avec les tableaux dynamiques",
      "Avec les tableaux 2D"
    ],
    "answer": 1,
    "explanation": "Le cours avertit avec ⚠️ : « Cela fonctionne uniquement dans le même scope. »"
  },
  {
    "id": 13,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, quelle relation lie le nom d'un tableau et les pointeurs ?",
    "options": [
      "tab == tab[0]",
      "tab == &tab[0]",
      "*tab == &tab[0]",
      "tab est un pointeur modifiable"
    ],
    "answer": 1,
    "explanation": "Le cours indique : « En C le nom du tableau est un pointeur constant qui stocke toujours l'adresse de la première cellule donc : tab == &tab[0] »"
  },
  {
    "id": 14,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, les deux écritures suivantes sont-elles équivalentes ?\nprintf(\"%d\", tab[2]);\nprintf(\"%d\", *(tab + 2));",
    "options": [
      "Non, elles donnent des résultats différents",
      "Oui, les deux écritures sont équivalentes",
      "Seulement pour les tableaux dynamiques",
      "Seulement pour les tableaux de char"
    ],
    "answer": 1,
    "explanation": "Le cours affirme : « Les deux écritures sont équivalentes. »"
  },
  {
    "id": 15,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, l'opération tab++ est-elle autorisée ?",
    "options": [
      "Oui, elle avance au prochain élément",
      "Non, c'est interdit car un tableau n'est pas un pointeur modifiable",
      "Oui, mais seulement en C99",
      "Non, sauf pour les tableaux dynamiques"
    ],
    "answer": 1,
    "explanation": "Le cours précise : « tab++ // ❌ interdit. Un tableau n'est pas un pointeur modifiable. »"
  },
  {
    "id": 16,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, quelle est la syntaxe pour allouer dynamiquement un tableau avec malloc ?",
    "options": [
      "type * tab = malloc(taille);",
      "type * tab = (type *) malloc(taille * sizeof(type));",
      "type tab[] = malloc(taille);",
      "type * tab = new type[taille];"
    ],
    "answer": 1,
    "explanation": "Le cours donne : « type * nomtableau = (type *) malloc (taille * sizeof(type)); »"
  },
  {
    "id": 17,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, quelle est la syntaxe pour allouer dynamiquement avec calloc ?",
    "options": [
      "type * tab = calloc(taille * sizeof(type));",
      "type * tab = (type *) calloc(taille, sizeof(type));",
      "type * tab = calloc(sizeof(type), taille);",
      "type tab[] = calloc(taille);"
    ],
    "answer": 1,
    "explanation": "Le cours donne : « type * nomtableau = (type *) calloc (taille, sizeof(type)); »"
  },
  {
    "id": 18,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, que se passe-t-il quand realloc donne une taille supérieure à l'ancienne ?",
    "options": [
      "Le contenu est perdu",
      "Le contenu de l'ancienne zone est conservé",
      "Le tableau est réinitialisé à 0",
      "Il faut recopier manuellement"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « Lorsque la nouvelle taille demandée est supérieure à l'ancienne, le contenu de l'ancienne zone est conservé. »"
  },
  {
    "id": 19,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, que se passe-t-il quand realloc donne une taille inférieure à l'ancienne ?",
    "options": [
      "Erreur de compilation",
      "Le début de l'ancienne zone verra son contenu inchangé",
      "Tout le contenu est perdu",
      "Le programme plante"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « Dans le cas où la nouvelle taille est inférieure, le début de l'ancienne zone verra son contenu inchangé. »"
  },
  {
    "id": 20,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, combien de boucles for imbriquées faut-il pour parcourir un tableau 2D ?",
    "options": [
      "Une seule",
      "Deux boucles for imbriquées",
      "Trois",
      "Aucune, on utilise while"
    ],
    "answer": 1,
    "explanation": "Le cours indique : « on utilisera deux boucles for imbriquée c'est à dire une boucle à l'intérieur d'une autre boucle. »"
  },
  {
    "id": 21,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, quelle est la syntaxe pour saisir un élément de tableau avec scanf ?",
    "options": [
      "scanf(\"%d\", tab[i]);",
      "scanf(\"%d\", &tab[i]);",
      "scanf(tab[i]);",
      "read(&tab[i]);"
    ],
    "answer": 1,
    "explanation": "Le cours montre : « scanf(\"%d\", &tab[i]); »"
  },
  {
    "id": 22,
    "module": "tableaux",
    "difficulty": "moyen",
    "question": "Selon le cours, quand on place Nomtableau[indice] à gauche de l'opérateur d'affectation, cela signifie :",
    "options": [
      "On souhaite lire le contenu de la cellule",
      "On souhaite modifier l'élément se trouvant à cette position",
      "On affiche la valeur",
      "On libère la mémoire"
    ],
    "answer": 1,
    "explanation": "Le cours explique : « à gauche cela signifie que l'on souhaite modifier l'élément se trouvant à cette position. »"
  },
  {
    "id": 23,
    "module": "tableaux",
    "difficulty": "difficile",
    "question": "Selon le cours, quelle est la méthode RECOMMANDÉE pour un tableau 2D dynamique ?",
    "options": [
      "Double pointeur (int **)",
      "Tableau 2D contigu avec int (*tab)[colonnes] = malloc(...)",
      "Tableau de tableaux avec VLA",
      "Utiliser realloc pour chaque ligne"
    ],
    "answer": 1,
    "explanation": "Le cours indique : « Méthode 1 — Tableau 2D contigu (RECOMMANDÉE). C'est la méthode la plus propre et la plus performante. »"
  },
  {
    "id": 24,
    "module": "tableaux",
    "difficulty": "difficile",
    "question": "Selon le cours, quels sont les avantages de la méthode 1 (tableau 2D contigu) ?",
    "options": [
      "Facile à comprendre et compatible avec C89",
      "Mémoire contiguë, Cache-friendly, un seul malloc, un seul free, syntaxe naturelle",
      "Plus rapide à allouer mais mémoire fragmentée",
      "Compatible avec toutes les versions de C"
    ],
    "answer": 1,
    "explanation": "Le cours liste : « ✔ Mémoire contiguë, ✔ Cache-friendly, ✔ Un seul malloc, ✔ Un seul free, ✔ Syntaxe naturelle. »"
  },
  {
    "id": 25,
    "module": "tableaux",
    "difficulty": "difficile",
    "question": "Selon le cours, quels sont les problèmes de la méthode 2 (double pointeur) pour les tableaux 2D ?",
    "options": [
      "Un seul malloc mais syntaxe complexe",
      "Plusieurs malloc, Mémoire fragmentée, Moins performant, Plus complexe à gérer",
      "Impossible avec les types float",
      "Ne fonctionne qu'en C11"
    ],
    "answer": 1,
    "explanation": "Le cours liste : « ❌ Plusieurs malloc, ❌ Mémoire fragmentée, ❌ Moins performant, ❌ Plus complexe à gérer »"
  },
  {
    "id": 26,
    "module": "tableaux",
    "difficulty": "difficile",
    "question": "Selon le cours, comment allouer un tableau 2D avec la méthode double pointeur ?",
    "options": [
      "int **tab = malloc(lignes * colonnes * sizeof(int));",
      "int **tab = malloc(lignes * sizeof(int*)); puis tab[i] = malloc(colonnes * sizeof(int)); en boucle",
      "int (*tab)[col] = malloc(lignes * sizeof(*tab));",
      "calloc(lignes, colonnes);"
    ],
    "answer": 1,
    "explanation": "Le cours montre : « int **tab = malloc(lignes * sizeof(int*)); » suivi d'une boucle « tab[i] = malloc(colonnes * sizeof(int)); »"
  },
  {
    "id": 27,
    "module": "tableaux",
    "difficulty": "difficile",
    "question": "Selon le cours, comment libérer un tableau 2D créé avec la méthode double pointeur ?",
    "options": [
      "free(tab); suffit",
      "free(tab[0]); puis free(tab);",
      "Il faut free(tab[i]) en boucle PUIS free(tab)",
      "Il faut realloc(tab, 0);"
    ],
    "answer": 2,
    "explanation": "Le cours montre : « for (...) { free(tab[i]); } free(tab); »"
  },
  {
    "id": 28,
    "module": "tableaux",
    "difficulty": "difficile",
    "question": "Selon le cours, pour parcourir un tableau avec un pointeur, quel est le code correct ?",
    "options": [
      "int *p = &tab; while(p) p++;",
      "int *p = tab; int *end = tab + 5; while (p < end) { printf(\"%d\\n\", *p); p++; }",
      "int p = tab[0]; while(p < tab[5]) p++;",
      "for(int *p = tab; *p != 0; p++)"
    ],
    "answer": 1,
    "explanation": "Le cours montre exactement : « int *p = tab; int *end = tab + 5; while (p < end) { printf(\"%d\\n\", *p); p++; } »"
  },
  {
    "id": 29,
    "module": "tableaux",
    "difficulty": "difficile",
    "question": "Selon le cours (version C moderne), quelle est la syntaxe pour parcourir un tableau avec size_t ?",
    "options": [
      "for(int i=0; i<5; i++)",
      "size_t size = sizeof(tab)/sizeof(tab[0]); for(int *p = tab; p < tab + size; p++)",
      "sizeof(tab) puis while",
      "Il n'y a pas de version moderne dans le cours"
    ],
    "answer": 1,
    "explanation": "Le cours montre la version C moderne : « size_t size = sizeof(tab)/sizeof(tab[0]); for (int *p = tab; p < tab + size; p++) { printf(\"%d\\n\", *p); } »"
  },
  {
    "id": 30,
    "module": "tableaux",
    "difficulty": "difficile",
    "question": "Selon le cours, la syntaxe de realloc est :",
    "options": [
      "realloc(taille);",
      "nomtableau = realloc(nomtableau, taille);",
      "nomtableau = (type *)realloc(nomtableau, taille * sizeof(type));",
      "realloc(nomtableau);"
    ],
    "answer": 2,
    "explanation": "Le cours donne : « nomtableau = (type *)realloc(nomtableau, taille * sizeof(type)); »"
  },
  {
    "id": 31,
    "module": "fonctions",
    "difficulty": "facile",
    "question": "Selon le cours, que sont les fonctions utilisateur en C ?",
    "options": [
      "Des fonctions du système d'exploitation",
      "Des fonctions créées par le programmeur, par opposition aux fonctions de la bibliothèque standard",
      "Des fonctions qui ne retournent rien",
      "Des fonctions récursives uniquement"
    ],
    "answer": 1,
    "explanation": "Le cours définit : « Les fonctions utilisateur sont des fonctions créées par le programmeur, par opposition aux fonctions de la bibliothèque standard (printf, malloc, etc.). »"
  },
  {
    "id": 32,
    "module": "fonctions",
    "difficulty": "facile",
    "question": "Selon le cours, quelle est la structure d'une définition de fonction ?",
    "options": [
      "function nom(params) { }",
      "nom(params) : type { }",
      "type_retour nom_fonction(parametres) { instructions; return valeur; }",
      "def nom(params) -> type"
    ],
    "answer": 2,
    "explanation": "Le cours montre : « type_retour nom_fonction(parametres) { // instructions return valeur; } »"
  },
  {
    "id": 33,
    "module": "fonctions",
    "difficulty": "facile",
    "question": "Selon le cours, quand une fonction ne retourne aucune valeur, on utilise le mot-clé :",
    "options": [
      "null",
      "empty",
      "void",
      "none"
    ],
    "answer": 2,
    "explanation": "Le cours dit : « Quand une fonction ne retourne aucune valeur à la place du type de retour on utilise le mot clé void. »"
  },
  {
    "id": 34,
    "module": "fonctions",
    "difficulty": "facile",
    "question": "Selon le cours, quand une fonction ne reçoit aucun argument, on utilise :",
    "options": [
      "Le mot-clé void",
      "Les parenthèses vides",
      "Le mot-clé null",
      "Rien du tout"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « Quand la fonction ne reçoit aucun argument on utilise les parenthèses vides. »"
  },
  {
    "id": 35,
    "module": "fonctions",
    "difficulty": "facile",
    "question": "Selon le cours, pour préciser qu'une fonction retourne une valeur, on utilise :",
    "options": [
      "printf()",
      "output()",
      "return",
      "send"
    ],
    "answer": 2,
    "explanation": "Le cours dit : « Pour préciser qu'une fonction retourne une valeur en utilisant le mot clé return. »"
  },
  {
    "id": 36,
    "module": "fonctions",
    "difficulty": "facile",
    "question": "Selon le cours, quels sont les modes de transmission des arguments en C ?",
    "options": [
      "Par référence et par copie",
      "Par valeur et par adresse (ou par pointeur)",
      "Par variable et par constante",
      "Par entrée et par sortie"
    ],
    "answer": 1,
    "explanation": "Le cours indique : « En C il existe deux modes de transmission : la transmission par valeur et la transmission par adresse ou par pointeur. »"
  },
  {
    "id": 37,
    "module": "fonctions",
    "difficulty": "facile",
    "question": "Selon le cours, qu'est-ce qu'une fonction récursive ?",
    "options": [
      "Une fonction très rapide",
      "Une fonction qui s'appelle elle-même pour résoudre un problème en le réduisant en sous-problèmes plus simples",
      "Une fonction sans return",
      "Une fonction de la bibliothèque standard"
    ],
    "answer": 1,
    "explanation": "Le cours définit : « Une fonction récursive est une fonction qui s'appelle elle-même pour résoudre un problème en le réduisant en sous-problèmes plus simples. »"
  },
  {
    "id": 38,
    "module": "fonctions",
    "difficulty": "facile",
    "question": "Selon le cours, toute récursion repose sur deux éléments fondamentaux :",
    "options": [
      "malloc et free",
      "for et while",
      "Cas de base (condition d'arrêt) et Cas récursif",
      "Type et nom"
    ],
    "answer": 2,
    "explanation": "Le cours dit : « Cas de base (base case) → condition d'arrêt / Cas récursif → appel à la fonction avec un problème plus petit. »"
  },
  {
    "id": 39,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, pourquoi déclare-t-on un prototype de fonction ?",
    "options": [
      "Pour rendre la fonction plus rapide",
      "Pour permettre au compilateur de vérifier les types et éviter les erreurs implicites",
      "Pour allouer de la mémoire",
      "Pour afficher la documentation"
    ],
    "answer": 1,
    "explanation": "Le cours explique : « permet au compilateur de vérifier les types, évite les erreurs implicites (important en C strict). »"
  },
  {
    "id": 40,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, en transmission par valeur, que se passe-t-il quand on modifie les paramètres muets ?",
    "options": [
      "Les paramètres effectifs sont modifiés",
      "Les modifications ne se répercutent pas sur les paramètres effectifs",
      "Le programme plante",
      "Les deux sont modifiés"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « les modifications effectuées sur les paramètres muets ne se répercutent pas sur les paramètres effectifs. »"
  },
  {
    "id": 41,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, avec l'échange par valeur : void echange(int a, int b){...}\nSi x=8, y=7, après echange(x,y), que valent x et y ?",
    "options": [
      "x=7, y=8",
      "x=8, y=7",
      "x=0, y=0",
      "Erreur"
    ],
    "answer": 1,
    "explanation": "Le cours montre : « Après echange x = 8 et y = 7 » (pas de changement, car transmission par valeur)."
  },
  {
    "id": 42,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, en transmission par adresse, que se passe-t-il ?",
    "options": [
      "Les paramètres effectifs transmettent leurs valeurs",
      "Les paramètres effectifs transmettent leurs adresses et les modifications se répercutent",
      "Seul le premier paramètre est modifié",
      "Il faut utiliser return obligatoirement"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « les paramètres effectifs transmettent leurs adresses [...] les modifications se répercutent sur les paramètres effectifs. »"
  },
  {
    "id": 43,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, avec l'échange par adresse : void echange(int *a, int *b){...}\nSi x=8, y=7, après echange(&x,&y), que valent x et y ?",
    "options": [
      "x=8, y=7",
      "x=7, y=8",
      "x=0, y=0",
      "Erreur"
    ],
    "answer": 1,
    "explanation": "Le cours montre : « Après echange x = 7 et y = 8 »"
  },
  {
    "id": 44,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, dans la fonction factorielle : int fact(int n), quel est le cas de base ?",
    "options": [
      "n == 1 → return 1",
      "n == 0 → return 1",
      "n < 0 → return 0",
      "n == 2 → return 2"
    ],
    "answer": 1,
    "explanation": "Le cours montre : « if (n == 0) return 1; »"
  },
  {
    "id": 45,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, le déroulement de fact(4) est :",
    "options": [
      "4 * 3 * 2 * 1 = 24",
      "4 + 3 + 2 + 1 = 10",
      "4! = 16",
      "4 * fact(3) → 4 * 3 * fact(2) → ... → retour = 1"
    ],
    "answer": 3,
    "explanation": "Le cours montre : « fact(4) → 4 * fact(3) → 4 * 3 * fact(2) → 4 * 3 * 2 * fact(1) → 4 * 3 * 2 * 1 * fact(0) → retour = 1 »"
  },
  {
    "id": 46,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, qu'est-ce qu'une fonction inline ?",
    "options": [
      "Une fonction qui exécute en parallèle",
      "Un mécanisme d'optimisation qui suggère au compilateur de remplacer l'appel par son code directement",
      "Une fonction qui ne compile pas",
      "Une fonction qui s'appelle elle-même"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « Les fonctions inline suggèrent au compilateur de remplacer l'appel de fonction par son code directement (inlining), afin de réduire le coût d'appel. »"
  },
  {
    "id": 47,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, le compilateur peut refuser l'inlining si :",
    "options": [
      "La fonction retourne void",
      "La fonction a trop de paramètres",
      "La fonction est trop grande, elle est récursive, ou l'optimisation est désactivée (-O0)",
      "La fonction est static"
    ],
    "answer": 2,
    "explanation": "Le cours liste : « la fonction est trop grande, elle est récursive, optimisation désactivée (-O0). »"
  },
  {
    "id": 48,
    "module": "fonctions",
    "difficulty": "moyen",
    "question": "Selon le cours, qu'est-ce qu'un pointeur de fonction ?",
    "options": [
      "Un tableau de fonctions",
      "Une variable qui contient l'adresse d'une fonction",
      "Un pointeur vers un tableau",
      "Un prototype de fonction"
    ],
    "answer": 1,
    "explanation": "Le cours définit : « Un pointeur de fonction est une variable qui contient l'adresse d'une fonction. »"
  },
  {
    "id": 49,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, quelle est la syntaxe de déclaration d'un pointeur de fonction ?",
    "options": [
      "type_retour *nom(types_params);",
      "type_retour (*nom_pointeur)(types_parametres);",
      "pointer type_retour nom(types_params);",
      "type_retour nom*(types_params);"
    ],
    "answer": 1,
    "explanation": "Le cours donne : « type_retour (*nom_pointeur)(types_parametres); »"
  },
  {
    "id": 50,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, à quoi servent les callbacks avec les pointeurs de fonctions ?",
    "options": [
      "À accélérer le programme",
      "À passer une fonction en argument d'une autre fonction",
      "À créer des variables globales",
      "À éviter les boucles for"
    ],
    "answer": 1,
    "explanation": "Le cours explique : « Callbacks : Permet de passer une fonction en argument. »"
  },
  {
    "id": 51,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, à quoi servent les tables de dispatch ?",
    "options": [
      "À trier des données",
      "À remplacer des if ou switch",
      "À créer des fichiers",
      "À compiler plus vite"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « Tables de dispatch : Très utilisé pour remplacer des if ou switch. »"
  },
  {
    "id": 52,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, une fonction déclarée static est :",
    "options": [
      "Accessible depuis tous les fichiers",
      "Visible que dans le fichier source où elle est définie",
      "Automatiquement inline",
      "Constante"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « Une fonction déclarée static n'est visible que dans le fichier source où elle est définie. »"
  },
  {
    "id": 53,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, quelle est la bonne pratique moderne pour les fonctions dans les headers ?",
    "options": [
      "extern inline",
      "static inline",
      "volatile inline",
      "const inline"
    ],
    "answer": 1,
    "explanation": "Le cours dit : « static inline : ✔ C'est la bonne pratique moderne. Idéal pour les headers (.h). »"
  },
  {
    "id": 54,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, quelle est la différence entre récursion directe et récursion indirecte (croisée) ?",
    "options": [
      "Directe est plus rapide",
      "En directe la fonction s'appelle elle-même, en indirecte deux fonctions s'appellent mutuellement",
      "Indirecte ne fonctionne pas en C",
      "Il n'y a pas de différence"
    ],
    "answer": 1,
    "explanation": "Le cours explique : « Récursion directe : La fonction s'appelle elle-même. Récursion indirecte ou croisée : Deux fonctions s'appellent mutuellement. »"
  },
  {
    "id": 55,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, qu'est-ce que la récursion multiple ? Exemple donné ?",
    "options": [
      "Une récursion avec 3 cas de base",
      "Plusieurs appels récursifs dans la même fonction, ex: fib(n) = fib(n-1) + fib(n-2)",
      "Une récursion sans condition d'arrêt",
      "Une récursion avec des pointeurs"
    ],
    "answer": 1,
    "explanation": "Le cours montre la récursion multiple avec Fibonacci : « int fib(int n) { if (n <= 1) return n; return fib(n-1) + fib(n-2); } »"
  },
  {
    "id": 56,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, que se passe-t-il avec trop d'appels récursifs sans condition d'arrêt ?",
    "options": [
      "Le résultat est 0",
      "Stack overflow (dépassement de pile)",
      "Le programme est optimisé automatiquement",
      "Rien de spécial"
    ],
    "answer": 1,
    "explanation": "Le cours avertit : « ⚠️ Problèmes possibles : Stack overflow. Trop d'appels récursifs → dépassement de pile. »"
  },
  {
    "id": 57,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, pour compiler avec les optimisations inline, quelle commande utiliser ?",
    "options": [
      "gcc -o main main.c",
      "gcc -std=c23 -O2 -o main ./main.c",
      "gcc -Wall main.c",
      "gcc --inline main.c"
    ],
    "answer": 1,
    "explanation": "Le cours indique : « il faudra compiler avec l'option : gcc -std=c23 -O2 -o main ./main.c » où -O2 active l'optimisation."
  },
  {
    "id": 58,
    "module": "fonctions",
    "difficulty": "difficile",
    "question": "Selon le cours, quel est le code de la structure générale d'une fonction récursive ?",
    "options": [
      "type f(p){for(...){f(p-1);}}",
      "type f(p){if(cond_arret){return val;} return f(problème_réduit);}",
      "type f(p){while(true){f(p);}}",
      "void f(){f();}"
    ],
    "answer": 1,
    "explanation": "Le cours montre : « type fonction(paramètres) { if (condition_arret) { return valeur; } return fonction(problème_réduit); } »"
  },
  {
    "id": 109,
    "module": "bases",
    "difficulty": "facile",
    "question": "Selon le cours, quelle est l'extension par convention d'un fichier source C ?",
    "options": [
      ".cpp",
      ".C",
      ".txt",
      ".py"
    ],
    "answer": 1,
    "explanation": "Le cours précise : « Le fichier source d'un programme écrit en langage C, est un simple fichier texte dont l'extension est par convention (.C). »"
  },
  {
    "id": 110,
    "module": "bases",
    "difficulty": "facile",
    "question": "Le langage C est-il sensible à la casse (différencie majuscule/minuscule) ?",
    "options": [
      "Non, A est identique à a",
      "Oui, le langage C est sensible à la casse",
      "Seulement pour les constantes",
      "Seulement sous Linux"
    ],
    "answer": 1,
    "explanation": "Le cours précise : « Le langage C est sensible à la casse (en anglais case sensitive), cela signifie qu'un nom contenant des majuscules est différent du même nom écrit en minuscules. »"
  },
  {
    "id": 111,
    "module": "bases",
    "difficulty": "facile",
    "question": "Par quoi se termine toujours une instruction simple en langage C ?",
    "options": [
      "Un point ( . )",
      "Un point-virgule ( ; )",
      "Un deux-points ( : )",
      "Rien"
    ],
    "answer": 1,
    "explanation": "Le cours stipule : « En langage C, toute instruction se termine par un point-virgule. »"
  },
  {
    "id": 112,
    "module": "bases",
    "difficulty": "facile",
    "question": "Selon le cours, quels sont les délimiteurs pour créer des commentaires en C ?",
    "options": [
      "// et //",
      "<-- et -->",
      "/* et */",
      "#"
    ],
    "answer": 2,
    "explanation": "Le cours indique : « Pour ce faire, il faut utiliser des balises... Ces délimiteurs sont /* et */. »"
  },
  {
    "id": 113,
    "module": "bases",
    "difficulty": "facile",
    "question": "Quelle est la fonction principale par laquelle tout programme C s'exécute ?",
    "options": [
      "start()",
      "begin()",
      "main()",
      "init()"
    ],
    "answer": 2,
    "explanation": "Le cours explique : « Un programme écrit en langage C comporte une fonction principale appelée main()... c'est par cette fonction que le programme s'exécute. »"
  },
  {
    "id": 114,
    "module": "bases",
    "difficulty": "facile",
    "question": "Quel type de données est utilisé pour stocker un caractère (ex: 'A') ?",
    "options": [
      "string",
      "varchar",
      "char",
      "caractere"
    ],
    "answer": 2,
    "explanation": "Le cours précise que les constantes de type caractère se notent entre apostrophes, et que « Le mot clé char permet de définir le type caractère. »"
  },
  {
    "id": 115,
    "module": "bases",
    "difficulty": "facile",
    "question": "Que fait la séquence d'échappement \\n ?",
    "options": [
      "Retour arrière (Backspace)",
      "Cloche (alert)",
      "Saut de ligne (Line Feed)",
      "Tabulation horizontale"
    ],
    "answer": 2,
    "explanation": "La table des caractères donne : « \\n : Saut de ligne (Line Feed) »"
  },
  {
    "id": 116,
    "module": "bases",
    "difficulty": "facile",
    "question": "Que dit le cours sur le comportement de do... while par rapport à while ?",
    "options": [
      "do... while ne s'exécute jamais si la condition est fausse au départ",
      "do... while est toujours parcourue au moins une fois",
      "Il n'y a aucune différence",
      "do... while s'utilise sans accolade"
    ],
    "answer": 1,
    "explanation": "Le cours dit concernant do... while : « de par sa nature même, elle est toujours parcourue au moins une fois. »"
  },
  {
    "id": 117,
    "module": "bases",
    "difficulty": "facile",
    "question": "Quel spécificateur de format utilise-t-on avec printf pour lire ou afficher un entier dans scanf/printf ?",
    "options": [
      "%c",
      "%s",
      "%f",
      "%d"
    ],
    "answer": 3,
    "explanation": "Le tableau des codes de conversion indique : « Entier : %d »"
  },
  {
    "id": 118,
    "module": "bases",
    "difficulty": "facile",
    "question": "Que fait l'expression putchar(c) ; ?",
    "options": [
      "Joue le même rôle que : scanf(\"%c\", &c) ;",
      "Joue le même rôle que : printf(\"%c\", c) ;",
      "Saisit un caractère au clavier",
      "Efface l'écran"
    ],
    "answer": 1,
    "explanation": "Le cours précise explicitement : « L'expression : putchar(c) ; joue le même rôle que : printf(\"%c\", c) ; »"
  },
  {
    "id": 119,
    "module": "bases",
    "difficulty": "moyen",
    "question": "Quelle macro est utilisée pour définir une constante sans type explicite ?",
    "options": [
      "#include",
      "#define",
      "const",
      "#constant"
    ],
    "answer": 1,
    "explanation": "Le cours donne l'exemple de création de constante : « En utilisant la macro #define » (ex: #define PI 3.14)."
  },
  {
    "id": 120,
    "module": "bases",
    "difficulty": "moyen",
    "question": "Quelle est la particularité si l'on précise une déclaration de variable sans initialisation ?",
    "options": [
      "La variable prend la valeur 0",
      "La variable ne peut plus être modifiée",
      "Elle contient une valeur par défaut nommée garbage (ordure)",
      "Le code ne compilera pas"
    ],
    "answer": 2,
    "explanation": "Le cours précise en remarque : « En C si vous déclarer une variable sans l'initialiser elle contient une valeur par défaut nommée garbage. »"
  },
  {
    "id": 121,
    "module": "bases",
    "difficulty": "moyen",
    "question": "Quelle instruction effectue de manière stricte une 'pré-incrémentation' de a ?",
    "options": [
      "a += 1;",
      "a++;",
      "++a;",
      "a = a + 1;"
    ],
    "answer": 2,
    "explanation": "Le cours indique : « Lorsqu'il est placer à gauche on parle de pré incrémentation (++nom_variable) »"
  },
  {
    "id": 122,
    "module": "bases",
    "difficulty": "moyen",
    "question": "Quelles sont les valeurs de 's' et 'b' après : int a = 5, b = 3; int s = a + (++b); ?",
    "options": [
      "s=9, b=4",
      "s=8, b=3",
      "s=8, b=4",
      "s=9, b=3"
    ],
    "answer": 0,
    "explanation": "Le cours répond : « La pré incrémentation incrémente avant d'évaluer l'expression... après exécution s vaut 9, a vaut 5 et b vaut 4. »"
  },
  {
    "id": 123,
    "module": "bases",
    "difficulty": "moyen",
    "question": "L'opérateur conditionnel ou ternaire (?) s'écrit sous quelle forme ?",
    "options": [
      "valeur1 : valeur2 ? condition",
      "condition ? valeur1 : valeur2",
      "condition : valeur1 ? valeur2",
      "? condition : valeur1 valeur2"
    ],
    "answer": 1,
    "explanation": "Le cours décrit l'opérateur ternaire : « nom_variable = condition ? valeur1 : valeur2 ; »"
  },
  {
    "id": 124,
    "module": "bases",
    "difficulty": "moyen",
    "question": "Quelle fonction de <stdio.h> donne l'équivalent de l'action de : scanf(\"%c\", &c); pour un caractère simple, mais en étant plus rapide ?",
    "options": [
      "putchar(c)",
      "printf()",
      "gets(c)",
      "getchar()"
    ],
    "answer": 3,
    "explanation": "Le cours stipule : « L'expression : c = getchar() ; joue le même rôle que : scanf(\"%c\", &c) ; »"
  },
  {
    "id": 125,
    "module": "bases",
    "difficulty": "moyen",
    "question": "À quoi sert le mot-clé 'break' à l'intérieur d'une instruction 'switch' ?",
    "options": [
      "À répéter le test sur l'expression",
      "À générer une erreur",
      "À sortir du bloc switch après l'exécution d'un case",
      "À aller à l'étiquette par défaut (default)"
    ],
    "answer": 2,
    "explanation": "Le document explique : « L'instruction break permet de sortir d'un bloc après l'exécution d'un case x, à son absence on passera automatiquement à l'étiquette suivant. »"
  },
  {
    "id": 126,
    "module": "bases",
    "difficulty": "moyen",
    "question": "Comment se comporte l'instruction scanf si elle tombe sur un espace pendant sa lecture ?",
    "options": [
      "Elle ignore l'espace et continue la lecture",
      "La fonction scanf s'arrête si elle tombe au cours de sa lecture sur un espace ou TAB",
      "Elle renvoie une erreur fatale",
      "Elle remplace l'espace par '_'"
    ],
    "answer": 1,
    "explanation": "Le cours émet un avertissement : « ATTENTION, La fonction scanf s'arrête si elle tombe au cours de sa lecture sur un espace, une tabulation ou une entrée. »"
  },
  {
    "id": 127,
    "module": "bases",
    "difficulty": "moyen",
    "question": "Selon le cours, que fait l'opération de référencement (&) ?",
    "options": [
      "Dé-référence l'adresse pour obtenir la valeur",
      "Obtient la taille de la zone mémoire",
      "Multiplie par deux l'adresse",
      "Obtient l'adresse d’une zone mémoire nommée"
    ],
    "answer": 3,
    "explanation": "Le cours informe : « Le référencement (&)... consiste à obtenir l'adresse d'une zone mémoire nommée. »"
  },
  {
    "id": 128,
    "module": "bases",
    "difficulty": "moyen",
    "question": "Que s'affiche-t-il après : int n = 10; int * pt = &n; printf(\"%d\", *pt) ?",
    "options": [
      "Rien, erreur de syntaxe",
      "L'adresse mémoire de la variable n",
      "La valeur 10",
      "Le chiffre 0"
    ],
    "answer": 2,
    "explanation": "Le cours dit que '*' est l'opérateur de déréférencement, donc *pt accède à la valeur pointée (10)."
  },
  {
    "id": 129,
    "module": "bases",
    "difficulty": "difficile",
    "question": "Dans une boucle 'for ([expr1]; [expr2]; [expr3])', que se passe-t-il si 'expression_2' (la condition) est absente ?",
    "options": [
      "Le programme ne compile pas car c'est obligatoire",
      "Elle est considérée comme fausse, la boucle s'arrête de suite",
      "Elle est considérée comme vraie, créant une boucle infinie",
      "L'expression_1 est évaluée à la place"
    ],
    "answer": 2,
    "explanation": "Le cours précise nettement : « Lorsque l'expression_2 est absente, elle est considérée comme vraie. »"
  },
  {
    "id": 130,
    "module": "bases",
    "difficulty": "difficile",
    "question": "Que permet l'instruction 'continue' ?",
    "options": [
      "Elle interrompt complètement la boucle comme break",
      "Elle continue tout droit le programme en ignorant les if/else",
      "Elle relance le programme entier",
      "Elle permet de passer prématurément au tour de boucle suivant en ignorant les instructions placées en dessous"
    ],
    "answer": 3,
    "explanation": "Le cours définit : « L'instruction continue permet de passer prématurément au tour de boucle suivant en ignorant toutes les instructions placées en dessous d’elle. »"
  },
  {
    "id": 131,
    "module": "bases",
    "difficulty": "difficile",
    "question": "Dans le contexte de scanf, comment purger les caractères restants dans le tampon (notamment la touche Entrée) ?",
    "options": [
      "En utilisant scanf(\"clear\");",
      "En redémarrant le programme",
      "En utilisant une regex : scanf(\"%*[^\\n]\"); suivie d'un getchar()",
      "En n'utilisant que gets() à la place"
    ],
    "answer": 2,
    "explanation": "Le cours détaille : « Pour remédier à ce problème on utilisera une expression régulière... scanf(\"%*[^\\n]\"); » et un getchar() ensuite."
  },
  {
    "id": 132,
    "module": "bases",
    "difficulty": "difficile",
    "question": "Comment lire de façon sécurisée une chaîne avec des espaces selon le cours ?",
    "options": [
      "Avec scanf(\"%s\"); sans rien changer",
      "Avec char nom; read(nom);",
      "Avec putchar(str);",
      "Par la fonction fgets, ex: fgets(nom, taille, stdin);"
    ],
    "answer": 3,
    "explanation": "Le cours souligne : « Pour remédier à ce problème (espaces) il faudra utiliser pour la lecture des chaînes... la fonction fgets. »"
  },
  {
    "id": 133,
    "module": "bases",
    "difficulty": "difficile",
    "question": "Concernant malloc, quel est son type de retour par défaut dans stdlib.h ?",
    "options": [
      "int*",
      "float*",
      "C'est void*, un pointeur universel ou générique",
      "malloc ne retourne rien, il est void"
    ],
    "answer": 2,
    "explanation": "Le cours stipule : « Comme malloc ne sait pas quel type elle doit retourner, elle renvoie le type void*. Ce sera un pointeur sur n'importe quel type. »"
  },
  {
    "id": 134,
    "module": "bases",
    "difficulty": "difficile",
    "question": "Quel résultat donne la soustraction de deux pointeurs de même type ?",
    "options": [
      "Une erreur de segmentation",
      "L'adresse du milieu entre les deux",
      "La taille d'un seul élément en mégaoctets",
      "Le nombre d'éléments du type en question situés entre les deux adresses"
    ],
    "answer": 3,
    "explanation": "Le cours sur la soustraction de pointeurs explique : « leur différence fournit le nombre d'éléments du type en question situés entre les deux adresses correspondantes. »"
  },
  {
    "id": 135,
    "module": "bases",
    "difficulty": "difficile",
    "question": "Dans le code : int a = 5, b = 3, s; s = a + (--b); Quelles sont les valeurs de s, a et b après exécution ?",
    "options": [
      "s=8, a=5, b=2",
      "s=7, a=5, b=2",
      "s=7, a=5, b=3",
      "s=8, a=5, b=3"
    ],
    "answer": 1,
    "explanation": "Le cours sur la pré-décrémentation démontre : « s = a + (--b) ; /* après exécution s vaut 7, a vaut 5 et b vaut 2 */ »"
  },
  {
    "id": 136,
    "module": "bases",
    "difficulty": "difficile",
    "question": "En quoi l'instruction 'goto' utilise t-elle des étiquettes (labels) en C ?",
    "options": [
      "Elles nécessitent d'être déclarées comme des variables globales avant utilisation",
      "On ne peut s'en servir que sous Windows",
      "Ce sont des variables usuelles que l'on n'a pas besoin de déclarer (avec un :)",
      "Elle utilise des '#define'"
    ],
    "answer": 2,
    "explanation": "Le cours informe : « en C les étiquettes sont des variables usuelles c’est à dire qu'on n'aura pas besoin de les déclarer. »"
  },
  {
    "id": 137,
    "module": "bases",
    "difficulty": "difficile",
    "question": "Sur un système typique, comment le cours distingue-t-il 'int', 'long' et 'long long' ?",
    "options": [
      "Ils ont toujours la même taille, peu importe la machine",
      "Leurs termes imposent des lettres, non des chiffres",
      "Toutes les tailles sont pareilles (tous les int n'ont pas la même taille sur toutes les machines) !",
      "long long int n'existe pas en C"
    ],
    "answer": 2,
    "explanation": "Le cours précise : « tous les int n'ont pas la même taille sur toutes les machines ! Chaque taille impose naturellement ses limites. »"
  },
  {
    "id": 138,
    "module": "bases",
    "difficulty": "difficile",
    "question": "Une variable 'unsigned int' permet :",
    "options": [
      "D'utiliser des entiers négatifs uniquement",
      "D'utiliser des entiers avec virgule flottante",
      "D'utiliser des entiers qui ne sont que positifs (non signés)",
      "De désactiver l'indexation de la mémoire"
    ],
    "answer": 2,
    "explanation": "Le cours explique en remarque : « Le C prévoit aussi des entiers non signés c’est-à-dire des entiers qui ne sont que positifs. »"
  },

  // ── QUESTIONS COMPLÉMENTAIRES (Pour atteindre les 100) ──
  
  // BASES
  { id:139, module:"bases", difficulty:"difficile",
    question:"Quel est le résultat de : printf(\"%d\", 5 / 2); ?",
    options:["2.5","3","2","Erreur de compilation"],
    answer:2, explanation:"En C, la division entre deux entiers donne un résultat entier (tronqué), donc 2." },
    
  { id:140, module:"bases", difficulty:"moyen",
    question:"Quel opérateur permet d'obtenir la taille en octets d'un type de donnée ?",
    options:["length()","size()","sizeof()","len"],
    answer:2, explanation:"L'opérateur sizeof permet de calculer la taille en mémoire, par exemple sizeof(int)." },

  { id:141, module:"bases", difficulty:"facile",
    question:"À quoi correspond typiquement un 'int' sur une machine 32 bits ?",
    options:["1 octet","2 octets","4 octets","8 octets"],
    answer:2, explanation:"Généralement, sur une architecture 32 bits (et la plupart des 64 bits), un int fait 4 octets." },
    
  { id:142, module:"bases", difficulty:"difficile",
    question:"Que vérifie l'expression : (a & 1) == 0 ?",
    options:["Si a est positif","Si a est pair","Si a est nul","Si a est impair"],
    answer:1, explanation:"L'opérateur & (ET bit à bit) avec 1 teste le bit de poids faible. S'il est à 0, le nombre est pair." },

  // TABLEAUX
  { id:143, module:"tableaux", difficulty:"moyen",
    question:"Si int T[10]; que représente T ?",
    options:["La taille du tableau","Un pointeur constant vers l'adresse du premier élément","La valeur du premier élément","Le dernier élément"],
    answer:1, explanation:"Le nom d'un tableau est évalué comme un pointeur constant vers l'adresse de son composant d'indice 0." },

  { id:144, module:"tableaux", difficulty:"difficile",
    question:"Pour allouer un tableau dynamique de 50 entiers, on utilise :",
    options:["int *t = malloc(50);","int *t = malloc(50 * sizeof(int));","int t = new int[50];","alloc(50);"],
    answer:1, explanation:"Il faut toujours multiplier le nombre d'éléments par la taille d'un élément (sizeof)." },
    
  { id:145, module:"tableaux", difficulty:"facile",
    question:"Où est stockée la mémoire allouée par malloc() ?",
    options:["Dans le processeur","Sur la pile (stack)","Sur le tas (heap)","Dans le disque dur"],
    answer:2, explanation:"La mémoire dynamique gérée manuellement par malloc et free réside sur le tas (heap)." },

  // FONCTIONS
  { id:146, module:"fonctions", difficulty:"moyen",
    question:"Que se passe-t-il si on omet le type de retour d'une fonction sous C89 ?",
    options:["Le compilateur refuse de compiler","La fonction retourne void par défaut","La fonction retourne un int par défaut","La fonction prend la valeur du premier return"],
    answer:2, explanation:"Dans l'ancienne norme C, si aucun type n'était spécifié, la fonction était par défaut de type int (bien que ce soit déconseillé aujourd'hui)." },

  { id:147, module:"fonctions", difficulty:"facile",
    question:"Comment faire en sorte qu'une fonction puisse modifier une variable locale de la fonction appelante ?",
    options:["Lui passer la variable par valeur","Déclarer la variable en global","Lui passer l'adresse de la variable (pointeur)","C'est impossible"],
    answer:2, explanation:"En C, pour modifier la variable d'une autre procédure, on simule le passage par référence en utilisant des pointeurs." },

  { id:148, module:"fonctions", difficulty:"difficile",
    question:"Un pointeur de fonction est souvent utilisé pour :",
    options:["Allouer de la mémoire plus rapidement","Créer des tableaux de taille variable","Implémenter des Callbacks (rappels)","Exécuter du code PHP"],
    answer:2, explanation:"Les pointeurs de fonctions permettent le passage d'une fonction en argument à une autre fonction, principe des Callbacks." },
    
  { id:149, module:"fonctions", difficulty:"difficile",
    question:"Dans le prototype 'void qsort(void *base, size_t nmemb, size_t size, int (*compar)(const void *, const void *));', que représente 'compar' ?",
    options:["Un entier définissant l'algorithme","Une macro de comparaison","Un pointeur vers une fonction de comparaison","Une structure définie par l'utilisateur"],
    answer:2, explanation:"'compar' est un pointeur vers la fonction que le trieur utilisera pour comparer deux éléments." },

  { id:150, module:"fonctions", difficulty:"moyen",
    question:"Quelle instruction met fin à l'exécution de la fonction entière ?",
    options:["break","continue","exit()","return"],
    answer:3, explanation:"Le fameux mot-clé return interrompt l'exécution d'une fonction (et peut renvoyer une valeur au code appelant)." }
];
