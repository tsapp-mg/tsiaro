/*
 * Tsiaro translations. The UI is written in French; when the language is English,
 * every text shown on screen goes through tr() (a MutationObserver translates the DOM).
 */
(function (global) {
  'use strict';

  var LANG = (global.DB && DB.settings().lang) || 'fr';
  // 1.5.1: Malagasy is paused (the dictionary below is kept for later); fall back to French
  if (LANG !== 'en') LANG = 'fr';

  var EN = {
    // 1.6.1
    'tâches': 'tasks', 'aujourd’hui': 'today', 'Pomodoro · Chrono': 'Pomodoro · Stopwatch', 'Rien de prévu': 'Nothing planned', 'notes': 'notes', 'note': 'note',
    'Tout supprimer': 'Delete all', 'Tout supprimer définitivement ?': 'Delete everything for good?', 'Supprimer définitivement ?': 'Delete for good?', 'Supprimer définitivement': 'Delete for good', 'Annuler': 'Cancel', 'Corbeille vidée': 'Bin emptied', 'Supprimé définitivement': 'Deleted for good',
    'Ce que tu supprimes reste ici 7 jours. Touche « Restaurer » pour le récupérer. Appui long : supprimer définitivement.': 'What you delete stays here for 7 days. Tap “Restore” to get it back. Long press: delete for good.',
    'Projet': 'Project', 'Mes projets': 'My projects', 'Tâches du jour': 'Today’s tasks', 'Ajouter un projet': 'Add a project', 'Gérer mes projets': 'Manage my projects', 'Modifier le projet': 'Edit project', 'Nouveau projet': 'New project', 'Nom du projet': 'Project name', 'Ex. Mémoire, Site web DECIMAL': 'E.g. Thesis, DECIMAL website', 'Couleur': 'Colour', 'Notes du projet': 'Project notes', 'Objectif, étapes, idées…': 'Goal, steps, ideas…', 'Temps de focus': 'Focus time', 'Donne un nom au projet': 'Give the project a name', 'Projet enregistré': 'Project saved', 'Cette semaine': 'This week', 'Total': 'Total', 'Rien de précis': 'Nothing specific', 'Je travaille sur…': 'I’m working on…',
    'Verrouillage': 'Lock', 'Verrouiller Tsiaro': 'Lock Tsiaro', 'Avec le code, le schéma ou l’empreinte de ton téléphone. Si tu oublies, c’est le code du téléphone qui compte : rien à récupérer dans Tsiaro.': 'With your phone’s PIN, pattern or fingerprint. If you forget, your phone’s code is what counts: nothing to recover in Tsiaro.', 'Le verrouillage marche dans l’app Android.': 'The lock works in the Android app.', 'Mets d’abord un code ou une empreinte sur ton téléphone (Paramètres > Sécurité).': 'First set a PIN or fingerprint on your phone (Settings > Security).', 'Tsiaro est verrouillé': 'Tsiaro is locked', 'Verrouillage retiré': 'Lock removed', 'Verrouillé': 'Locked', 'Mis à la corbeille (7 jours)': 'Moved to the bin (7 days)',
    'Dessine ton schéma': 'Draw your pattern', 'Schéma oublié ? Utiliser le code de secours': 'Forgot your pattern? Use the backup code', 'Trop d’essais. Réessaie dans 30 secondes.': 'Too many tries. Try again in 30 seconds.', 'Schéma incorrect': 'Wrong pattern', 'Code de secours': 'Backup code', 'Écris le code de 6 caractères que tu as noté.': 'Type the 6-character code you wrote down.', 'Valider': 'Confirm', 'Retour au schéma': 'Back to the pattern', 'Code incorrect': 'Wrong code', 'Nouveau schéma enregistré': 'New pattern saved', 'Nouveau schéma': 'New pattern', 'Crée ton schéma': 'Create your pattern', 'Relie au moins 4 points': 'Connect at least 4 dots', 'Dessine-le encore pour confirmer': 'Draw it again to confirm', 'Pas pareil. Recommence.': 'Not the same. Start again.', 'Ton code de secours': 'Your backup code',
    'Note-le sur papier et garde-le. Si tu oublies ton schéma, ce code te permet d’en créer un nouveau. Il ne sera plus jamais affiché.': 'Write it on paper and keep it. If you forget your pattern, this code lets you create a new one. It will never be shown again.', 'J’ai noté mon code': 'I wrote my code down', 'Retirer le verrouillage ?': 'Remove the lock?', 'Retirer le verrouillage': 'Remove the lock', 'Verrouillé par un schéma Tsiaro. Si tu l’oublies : code de secours.': 'Locked with a Tsiaro pattern. If you forget it: backup code.', 'Verrouillé par le code, le schéma ou l’empreinte de ton téléphone.': 'Locked with your phone’s PIN, pattern or fingerprint.',
    'Si ton téléphone a un code ou une empreinte, Tsiaro l’utilise. Sinon tu dessines un schéma et tu reçois un code de secours de 6 caractères.': 'If your phone has a PIN or fingerprint, Tsiaro uses it. Otherwise you draw a pattern and get a 6-character backup code.', 'Changer le schéma': 'Change the pattern',
    'Enregistrer les modifications ?': 'Save changes?', 'Quitter sans enregistrer': 'Quit without saving', 'Continuer': 'Keep going', 'Note enregistrée': 'Note saved', 'Dessin enregistré': 'Drawing saved',
    // 2.0.1 recap
    'Récap de': 'Recap of', 'Tous les comptes · jour par jour': 'All accounts · day by day', 'Sorties': 'Out', 'Touche un jour pour voir le détail de ses opérations.': 'Tap a day to see its entries.', 'Aucune opération ce mois-ci.': 'No entries this month.', 'op.': 'entries',
    // 2.0.0-alpha2 sync
    'Tsiaro n’a pas reçu l’accès à son dossier Drive. Reconnecte-toi et coche bien la case « Google Drive » sur la page de Google.': 'Tsiaro did not get access to its Drive folder. Sign in again and tick the "Google Drive" box on Google’s page.', 'Sur la page de Google, laisse cochée la case « Google Drive » : sans elle, la synchro ne peut pas marcher.': 'On Google’s page, keep the "Google Drive" box ticked: without it, sync cannot work.', 'Connecte d’abord ton compte Google': 'Sign in with Google first',
    'Synchronisation': 'Sync', 'Se connecter avec Google': 'Sign in with Google', 'Synchroniser maintenant': 'Sync now', 'Se déconnecter': 'Sign out', 'Synchro automatique': 'Automatic sync', 'À l’ouverture et quand tu quittes l’app': 'When you open and leave the app', 'Dernière synchro': 'Last sync', 'jamais': 'never', 'Synchronisation en cours…': 'Syncing…', 'Synchronisé ✓': 'Synced ✓', 'Synchronisé': 'Synced', 'éléments reçus': 'items received', 'Connecté': 'Signed in', 'Ouverture de Google…': 'Opening Google…', 'Erreur de synchronisation': 'Sync error',
    'Connecte ton compte Google pour retrouver tes données sur ta tablette ou un nouveau téléphone. Tsiaro range une copie dans un dossier caché de ton Google Drive, que toi seul et Tsiaro pouvez lire. Les rappels médicaux restent sur cet appareil.': 'Connect your Google account to find your data on your tablet or a new phone. Tsiaro keeps a copy in a hidden folder of your Google Drive that only you and Tsiaro can read. Medical reminders stay on this device.',
    'La synchronisation se fait dans l’app Android.': 'Sync works in the Android app.', 'J’ai déjà Tsiaro : récupérer mes données (Google)': 'I already have Tsiaro: get my data back (Google)', 'Se déconnecter de Google ? Tes données restent sur cet appareil et dans ton Drive.': 'Sign out of Google? Your data stays on this device and in your Drive.',
    'Pas de connexion internet. Tes données restent sur l’appareil, on réessaiera plus tard.': 'No internet connection. Your data stays on the device, we will try again later.', 'Google demande de te reconnecter.': 'Google asks you to sign in again.', 'Connexion annulée.': 'Sign-in cancelled.', 'Ton Google Drive est plein.': 'Your Google Drive is full.', 'Aucun navigateur trouvé pour la connexion Google.': 'No browser found for Google sign-in.', 'La connexion a expiré, réessaie.': 'Sign-in expired, try again.', 'Google n’a pas donné l’accès durable. Réessaie la connexion.': 'Google did not give lasting access. Try signing in again.', 'Disponible dans l’app Android.': 'Available in the Android app.',
    // 2.0.6
    'Payer': 'Pay', 'appli': 'app', 'suis le menu': 'follow the menu', 'opérations fixes à confirmer': 'fixed operations to confirm', 'opération fixe à confirmer': 'fixed operation to confirm', 'Cours du jour : pas encore téléchargé': 'Exchange rate: not downloaded yet',
    // 2.0.5
    'Contact (facultatif)': 'Contact (optional)', 'Choisir un contact': 'Choose a contact', 'Numéro': 'Number', 'Ce contact n’a pas de numéro': 'This contact has no number', 'Bonjour': 'Hello', 'bien reçu': 'I received', 'petit rappel pour les': 'a quick reminder about the', 'Merci !': 'Thank you!', 'Demander': 'Request', 'Remercier': 'Thank', 'Message': 'Message', 'le prêt': 'the loan', 'est entièrement remboursé. Merci !': 'is fully repaid. Thank you!', 'la mensualité de': 'the instalment of', 'est prévue le': 'is due on',
    // 2.0.4
    'Ajouter un contact': 'Add a contact', 'Appeler': 'Call', 'Copier le numéro': 'Copy number', 'Retirer la carte': 'Remove the card', 'Contact ajouté': 'Contact added', 'Numéro copié': 'Number copied', 'Impossible de lire ce contact': 'Could not read this contact',
    // 2.0.2
    'Sélection': 'Select', 'Carré': 'Square', 'Triangle': 'Triangle', 'Rien à sélectionner ici': 'Nothing to select here', 'Sélection supprimée': 'Selection deleted',
    // 2.0.0
    'Stockage : base interne 2.0': 'Storage: internal database 2.0', 'Stockage : ancien mode (localStorage)': 'Storage: old mode (localStorage)', 'Vérifier la nouvelle base': 'Check the new database', 'Ouvre Réglages et descends tout en bas.': 'Open Settings and scroll to the bottom.', 'La ligne « Stockage » doit dire « base interne 2.0 ».': 'The "Storage" line should say "internal database 2.0".', 'Vérifie que tes tâches, opérations et notes sont toutes là.': 'Check that your tasks, operations and notes are all there.',
    // 1.6.8
    'Agenda': 'Agenda',
    // 1.6.6
    'Opérations fixes à confirmer': 'Fixed operations to confirm', 'Tout confirmer': 'Confirm all', 'Confirmer': 'Confirm', 'Passer': 'Skip', 'Touche le montant s’il a changé ce mois-ci.': 'Tap the amount if it changed this month.', 'Opérations fixes': 'Fixed operations', 'Opération fixe': 'Fixed operation', 'Salaire, loyer, JIRAMA, internet… Ajoute-les une fois : Tsiaro les met chaque mois, tout seul ou après ta confirmation.': 'Salary, rent, electricity, internet… Add them once: Tsiaro adds them every month, by itself or after you confirm.', 'le': 'on the', 'dernier jour': 'last day', 'Automatique': 'Automatic', 'À confirmer': 'To confirm', 'Chaque mois': 'Every month', 'Le': 'On the', 'Le dernier jour du mois': 'The last day of the month', 'Modifier l’opération fixe': 'Edit fixed operation', 'Nouvelle opération fixe': 'New fixed operation', 'Sortie': 'Expense', 'Ex. Salaire, Loyer, JIRAMA': 'E.g. Salary, Rent, Electricity', 'Quel jour du mois ?': 'Which day of the month?', 'Comment l’ajouter ?': 'How to add it?', 'Active': 'Active', 'Désactive-la pour la mettre en pause sans la perdre.': 'Turn it off to pause it without losing it.', 'Compter aussi ce mois-ci': 'Count this month too', 'Si le jour est déjà passé ce mois-ci.': 'If the day has already passed this month.', 'Ajoutée toute seule le jour venu. Idéal pour un montant qui ne change pas (loyer, abonnement).': 'Added by itself on the day. Best for an amount that never changes (rent, subscription).', 'Le jour venu, une petite carte en haut du Portefeuille te demande de confirmer. Idéal pour un salaire qui peut changer.': 'On the day, a small card at the top of the Wallet asks you to confirm. Best for a salary that can change.', 'Donne un nom': 'Give it a name', 'Opération fixe enregistrée': 'Fixed operation saved', 'Supprimer cette opération fixe ?': 'Delete this fixed operation?', 'Supprimée. Les entrées déjà notées restent.': 'Deleted. Entries already recorded stay.', 'Montant de ce mois-ci': 'This month’s amount', 'Garder ce montant pour les prochains mois': 'Keep this amount for the next months', 'Pas ce mois-ci': 'Not this month', 'Tout est confirmé': 'All confirmed', 'Opérations fixes du mois ajoutées': 'This month’s fixed operations added', 'Opération fixe du mois ajoutée': 'This month’s fixed operation added',
    // 1.6.5
    'Fenêtres flottantes par-dessus les autres apps': 'Floating windows over other apps',
    'Aucune tâche': 'No task', 'Aucune tâche ce jour-là': 'No task that day', 'Le montant s’affiche alors dans la tâche (ex. ciment pour « Chantier »). On ne voit que les tâches du jour choisi.': 'The amount then shows in the task (e.g. cement for “Site work”). Only the tasks of the chosen day are listed.',
    // 1.6.4
    'Toutes': 'All', 'Épinglées': 'Pinned', 'Dossiers': 'Folders', 'Projets': 'Projects', 'Aucun dossier': 'No folder', 'Aucun projet': 'No project', 'Aucune note liée à ce projet. Appui long sur une note : « Lier à un projet ».': 'No note linked to this project. Long press a note: “Link to a project”.', 'Aucune note épinglée. Appui long sur une note : « Épingler ».': 'No pinned note. Long press a note: “Pin”.', 'Dossier vide. Appui long sur une note : « Ranger dans un dossier ».': 'Empty folder. Long press a note: “Move to a folder”.', 'Commencer la séance': 'Start the session', 'Expire…': 'Breathe out…', 'Inspire…': 'Breathe in…', 'Modifier le dossier': 'Edit folder', 'Nouveau dossier': 'New folder', 'Nom du dossier': 'Folder name', 'Ex. Chantier Ivato, Idées, Cours': 'E.g. Ivato site, Ideas, Classes', 'Note détachée du projet': 'Note unlinked from the project', 'Note liée au projet': 'Note linked to the project', 'Note rangée': 'Note moved', 'Note sortie du dossier': 'Note taken out of the folder', 'Pauses méditation activées': 'Meditation breaks on', 'Pauses normales': 'Normal breaks', 'Ajoute au moins une tâche': 'Add at least one task', 'Donne un nom au dossier': 'Give the folder a name', 'Dossier enregistré': 'Folder saved', 'Dossier supprimé': 'Folder deleted', 'Séance arrêtée': 'Session stopped', 'Séance terminée. Bravo !': 'Session finished. Well done!', 'Ajoute les tâches dans l’ordre où tu veux les faire.': 'Add the tasks in the order you want to do them.', 'Ajouter une tâche': 'Add a task', 'Appui long : épingler, ranger, dupliquer, supprimer': 'Long press: pin, move, duplicate, delete', 'Arrêter': 'Stop', 'Ce sont aussi tes projets du Pomodoro.': 'These are also your Pomodoro projects.', 'Chaque tâche dure le nombre de Pomodoros choisi, puis Tsiaro passe à la suivante.': 'Each task lasts the chosen number of Pomodoros, then Tsiaro moves to the next one.', 'Choisis…': 'Choose…', 'C’est parti': 'Let’s go', 'Lier à un projet': 'Link to a project', 'Méditation': 'Meditation', 'Nouvelle note ici': 'New note here', 'Pause méditation : suis le cercle, respire doucement.': 'Meditation break: follow the circle, breathe gently.', 'Pause méditation': 'Meditation break', 'Pauses méditation': 'Meditation breaks', 'Pendant les pauses, un cercle guide ta respiration (inspire 4 s, expire 6 s).': 'During breaks, a circle guides your breathing (in 4 s, out 6 s).', 'Pomodoros': 'Pomodoros', 'Post-it flottant': 'Floating post-it', 'Ranger dans un dossier': 'Move to a folder', 'Retirer': 'Remove', 'Supprimer le dossier garde ses notes : elles reviennent dans « Toutes ».': 'Deleting the folder keeps its notes: they go back to “All”.', 'Séance enchaînée': 'Chained session', 'Tâche suivante': 'Next task', 'Tâche terminée': 'Task done', 'Post-it': 'Post-it', 'Post-it ajouté à tes notes': 'Post-it added to your notes', 'Post-its ajoutés à tes notes': 'Post-its added to your notes', 'Ensuite :': 'Next:', 'Dernière tâche de la séance': 'Last task of the session',
    // 1.6.3
    'Commencer avec un modèle': 'Start from a template', 'Lire à côté de la note': 'Read next to the note', 'Un PDF': 'A PDF', 'Un fichier Excel': 'An Excel file', 'Fermer le document': 'Close the document',
    'Ouvrir un Excel': 'Open an Excel file', 'Écrire une note à côté': 'Write a note next to it', 'Notes sur': 'Notes on', 'Le lecteur Excel marche dans l’app Android.': 'The Excel viewer works in the Android app.',
    'Fichier Excel trop gros': 'Excel file too big', 'Impossible d’ouvrir ce fichier (.xlsx seulement)': 'Cannot open this file (.xlsx only)', 'Seules les 2000 premières lignes sont affichées.': 'Only the first 2000 rows are shown.',
    'Pomodoro flottant (par-dessus les autres apps)': 'Floating Pomodoro (over other apps)', 'Portefeuille du jour': 'Today’s wallet',
    // 1.6.0
    'Depuis un modèle': 'From a template', 'Ouvrir un PDF': 'Open a PDF', 'Modèles': 'Templates', 'Liste de courses': 'Shopping list', 'Journal du jour': 'Daily journal',
    'Objectifs de la semaine': 'Weekly goals', 'Visite de chantier': 'Site visit', 'Compte rendu de réunion': 'Meeting minutes', 'Dupliquer': 'Duplicate', 'Ouvrir': 'Open',
    'Épingler': 'Pin', 'Désépingler': 'Unpin', 'Note épinglée': 'Note pinned', 'Note désépinglée': 'Note unpinned', 'Note dupliquée': 'Note duplicated', 'copie': 'copy',
    'Mis à la corbeille (7 jours)': 'Moved to the bin (7 days)', 'Appui long : épingler, dupliquer, supprimer': 'Long press: pin, duplicate, delete',
    'Chercher partout : tâches, notes, argent': 'Search everything: tasks, notes, money', 'Écris au moins 2 lettres.': 'Type at least 2 letters.', 'Rien trouvé.': 'Nothing found.',
    'Corbeille': 'Bin', 'Corbeille (7 jours)': 'Bin (7 days)', 'Restaurer': 'Restore', 'Restauré': 'Restored', 'La corbeille est vide.': 'The bin is empty.', 'encore': 'still', 'jour': 'day',
    'Ce que tu supprimes reste ici 7 jours. Touche « Restaurer » pour le récupérer.': 'What you delete stays here for 7 days. Tap “Restore” to get it back.',
    'Opération': 'Entry', 'Sans titre': 'Untitled', 'Le lecteur PDF marche dans l’app Android.': 'The PDF reader works in the Android app.', 'Impossible d’ouvrir ce PDF': 'Cannot open this PDF',
    'Ce qui s’est bien passé': 'What went well', 'Ce que j’ai appris': 'What I learned', 'Demain, je veux': 'Tomorrow I want to', 'Mes 3 objectifs': 'My 3 goals', 'Pourquoi c’est important': 'Why it matters',
    'Lieu': 'Place', 'Présents': 'Present', 'Avancement': 'Progress', 'Problèmes constatés': 'Issues found', 'Actions à faire': 'Actions to do', 'Photos à prendre': 'Photos to take',
    'Objet': 'Subject', 'Participants': 'Participants', 'Décisions': 'Decisions', 'Actions (qui · quand)': 'Actions (who · when)',
    // 1.5.0
    'Clarté': 'Lightness', 'Côte à côte': 'Side by side',
    'Notes': 'Notes', 'Détails': 'Details', 'Dessin': 'Drawing', 'dessin': 'drawing', 'Note': 'Note', 'Lié à': 'Linked to', 'Ouvrir le jour': 'Open the day',
    'Derniers mouvements': 'Latest moves', 'Tout voir': 'See all', 'opérations': 'entries', 'autre': 'more', 'autres': 'more', 'Tâches': 'Tasks', 'Santé': 'Health',
    'Nouvelle note': 'New note', 'Écrire une note': 'Write a note', 'Faire un dessin': 'Make a drawing', 'Mes notes': 'My notes',
    'Rechercher une note': 'Search notes', 'Aucune note trouvée.': 'No note found.', 'Aucune note pour l’instant. Touche + pour écrire ou dessiner.': 'No notes yet. Tap + to write or draw.',
    'Aujourd’hui': 'Today', 'Dessin sans titre': 'Untitled drawing', 'Note sans titre': 'Untitled note', 'Titre': 'Title',
    'Supprimer cette note ?': 'Delete this note?', 'Note supprimée': 'Note deleted', 'Sélectionne d’abord le texte à surligner': 'Select the text to highlight first',
    'Livre': 'Book', 'Manuscrite': 'Handwriting', 'Uni': 'Plain', 'Pointillé': 'Dotted', 'Quadrillé': 'Grid', 'Écris ici…': 'Write here…',
    'Stylo': 'Pen', 'Feutre': 'Marker', 'Surligneur': 'Highlighter', 'Gomme': 'Eraser', 'Formes': 'Shapes', 'Texte': 'Text', 'Déplacer': 'Move',
    'Épaisseur': 'Thickness', 'Supprimer ce dessin ?': 'Delete this drawing?', 'Dessin supprimé': 'Drawing deleted', 'Exporter en image': 'Export as image',
    'Avec le fond': 'With the background', 'Fond uni (pour WhatsApp)': 'Plain background (for WhatsApp)', 'Le dessin est vide': 'The drawing is empty',
    'Trait droit': 'Straight line', 'Rectangle': 'Rectangle', 'Rond': 'Circle', 'Dollar canadien (CA$ · CAD)': 'Canadian dollar (CA$ · CAD)',
    'pris': 'taken', 'Fait ✓': 'Done ✓',
    "Nouveautés de la version": "What's new in this version",
    // 1.4.2 (icons instead of emoji)
    "Effacer seulement l’argent (comptes et prêts compris)": "Delete money only (accounts and loans included)",
    "Minuteur terminé": "Timer finished",
    "Effacer seulement les rappels médicaux": "Delete medication reminders only",
    "Budget déjà dépassé de": "Budget already exceeded by",
    "À ce rythme, ton budget sera épuisé vers le": "At this pace, your budget runs out around day",
    "Tu es dans ton budget. Tu peux encore dépenser": "You're within budget. You can still spend",
    "❚ Pause": "❚ Pause",
    "Tour": "Lap",
    "Tester une alarme (dans 10 secondes)": "Test an alarm (in 10 seconds)",
    "Exporter": "Export",
    "Importer": "Import",
    "Une tâche": "A task",
    "Effacer seulement l’argent": "Delete money only",
    "Effacer seulement les tâches et routines": "Delete tasks and routines only",
    "Tout effacer (remise à zéro)": "Delete everything (reset)",
    "Pomodoro terminé": "Pomodoro done",
    "Vérifier un solde": "Check a balance",
    "Compte à vérifier": "Account to check",
    "Ajoute d’abord une banque ou un mobile money": "First add a bank or mobile money account",
    "Chrono par-dessus les autres apps": "Stopwatch over other apps",
    // 1.4.0
    "Payé": "Paid",
    "Frais": "Fees",
    "Remboursement de prêt": "Loan repayment",
    "Compte": "Account",
    "Aucun": "None",
    "Guide d’utilisation": "User guide",
    "Comment ça marche ?": "How does it work?",
    "Banque": "Bank",
    "Mobile money": "Mobile money",
    "Espèces": "Cash",
    "Mes comptes": "My accounts",
    "Tsiaro calcule le solde de chaque compte à partir de ce que tu notes. Tes codes et mots de passe ne sont jamais demandés.": "Tsiaro computes each account's balance from what you record. Your PINs and passwords are never asked for.",
    "Créer : BNI, MVola, Orange Money, Espèces": "Create: BNI, MVola, Orange Money, Cash",
    "Un autre compte": "Another account",
    "Mon argent total": "My total money",
    "comptes": "accounts",
    "Ce transfert concerne un compte supprimé. Le supprimer ?": "This transfer involves a deleted account. Delete it?",
    "Transfert supprimé": "Transfer deleted",
    "Compte Espèces verrouillé : il ne peut pas être supprimé. Les opérations sans compte y vont automatiquement.": "Cash account locked: it cannot be deleted. Entries without an account go there automatically.",
    "Supprimer le compte entièrement ? Ses opérations passent dans Espèces.": "Delete the whole account? Its entries move to Cash.",
    "Le compte Espèces reste de type Espèces": "The Cash account stays a cash account",
    "modifier": "edit",
    "supprimer": "delete",
    "Opération supprimée": "Entry deleted",
    "Vider le solde (le compte reste)": "Clear the balance (the account stays)",
    "Choisis ce que tu veux effacer. Le compte lui-même n’est pas supprimé.": "Choose what to clear. The account itself is not deleted.",
    "Mettre le solde de départ à 0": "Set the opening balance to 0",
    "Effacer aussi toutes les opérations de ce compte": "Also clear every entry of this account",
    "Supprimer le compte entièrement": "Delete the whole account",
    "Solde de départ remis à 0": "Opening balance set to 0",
    "Effacer le solde de départ et": "Clear the opening balance and",
    "opération(s) de ce compte ? Le compte reste.": "entry(ies) of this account? The account stays.",
    "Compte vidé. Il est toujours là, à 0.": "Account cleared. It is still there, at 0.",
    "Supprimer le compte entièrement ? Ses opérations restent, mais sans compte.": "Delete the whole account? Its entries stay, without an account.",
    "compte": "account",
    "Par compte": "By account",
    "Touche un compte": "Tap an account",
    "Sans compte": "No account",
    "Cumul": "Running total",
    "ajouts": "additions",
    "Montant": "Amount",
    "Ajouter au cumul": "Add to total",
    "Ajouté. Total": "Added. Total",
    "touche Enregistrer": "tap Save",
    "Médicament supprimé": "Medicine deleted",
    "Entrée": "Income",
    "Dépense": "Expense",
    "Évolution sur 30 jours": "Last 30 days",
    "Vérifie tes soldes": "Check your balances",
    "Compare avec tes vraies apps (BNI, MVola…). Tsiaro te montre l’écart.": "Compare with your real apps (bank, mobile money…). Tsiaro shows you the gap.",
    "Vérifier": "Check",
    "Comptes": "Accounts",
    "Vérifié le": "Checked on",
    "Transfert": "Transfer",
    "Derniers transferts": "Latest transfers",
    "frais": "fee",
    "Nom": "Name",
    "Ex. MVola": "E.g. MVola",
    "Solde de départ": "Opening balance",
    "à la date du": "on",
    "Regarde ton solde dans ta vraie app (BNI, MVola…) et recopie-le ici. Ensuite Tsiaro le met à jour avec tes opérations.": "Look up your balance in your real app (bank, mobile money…) and copy it here. Tsiaro then keeps it up to date with your entries.",
    "Supprimer ce compte ? Les opérations restent, mais sans compte.": "Delete this account? Entries stay, without an account.",
    "Ajustement (vérification)": "Adjustment (check)",
    "Vérifier le solde": "Check balance",
    "Mouvements": "Movements",
    "De": "From",
    "Vers": "To",
    "Frais (retrait, envoi…)": "Fee (withdrawal, sending…)",
    "Note": "Note",
    "Ex. retrait au kiosque": "E.g. cash-out at the kiosk",
    "Un transfert entre tes comptes n’est pas une dépense. Seuls les frais comptent comme dépense.": "A transfer between your accounts is not an expense. Only the fee counts as an expense.",
    "Supprimer ce transfert ?": "Delete this transfer?",
    "Ouvre ta vraie app (ou tape le code solde), puis écris ici le solde exact.": "Open your real app (or dial the balance code), then type the exact balance here.",
    "Selon Tsiaro": "According to Tsiaro",
    "Solde réel": "Real balance",
    "Valider": "Confirm",
    "C’est juste, bravo !": "Spot on, well done!",
    "Écart": "Gap",
    "« Valider » ajoute un ajustement pour corriger.": "“Confirm” adds an adjustment to fix it.",
    "Il manque de l’argent : une dépense ou des frais oubliés ?": "Money is missing: a forgotten expense or fee?",
    "Il y a plus que prévu : une entrée oubliée ?": "There is more than expected: forgotten income?",
    "Touche le graphique pour voir un jour.": "Tap the chart to see a day.",
    "solde": "balance",
    "Mes prêts": "My loans",
    "Aucun prêt suivi. Ajoute ton prêt pour voir ce qu’il reste à payer et recevoir un rappel à chaque mensualité.": "No loan tracked. Add your loan to see what is left to pay and get a reminder for each instalment.",
    "Mensualité": "Instalment",
    "Reste à payer": "Left to pay",
    "Prochaine": "Next",
    "Mensualité en retard": "Instalment overdue",
    "J’ai payé la mensualité": "I paid the instalment",
    "Simulateurs": "Calculators",
    "Prêt": "Loan",
    "Prêts": "Loans",
    "Mensualité, coût total, est-ce que ça passe ?": "Instalment, total cost, can you afford it?",
    "Épargne": "Savings",
    "Combien mettre de côté pour ton objectif": "How much to save for your goal",
    "Astuce : compare toujours le TEG (taux effectif global). Il inclut les frais de dossier et l’assurance, pas seulement le taux affiché.": "Tip: always compare the APR (annual percentage rate). It includes fees and insurance, not just the advertised rate.",
    "Enregistrer le paiement de la mensualité": "Record payment of instalment",
    "Ex. Prêt moto BNI": "E.g. Motorbike loan",
    "Montant emprunté": "Amount borrowed",
    "Taux annuel (%)": "Yearly rate (%)",
    "Ex. 16": "E.g. 16",
    "Durée (mois)": "Length (months)",
    "1re mensualité le": "First instalment on",
    "Payé depuis le compte": "Paid from account",
    "Tu as déjà payé des mensualités ? Ajoute-les ensuite avec « J’ai payé ».": "Already paid some instalments? Add them afterwards with “I paid”.",
    "Intérêts": "Interest",
    "Remplis le montant et la durée.": "Fill in the amount and length.",
    "Mon prêt": "My loan",
    "Supprimer ce prêt ? Les paiements déjà notés restent dans tes dépenses.": "Delete this loan? Payments already recorded stay in your expenses.",
    "an": "year",
    "mois": "months",
    "Capital restant": "Principal left",
    "Intérêts totaux": "Total interest",
    "Coût total": "Total cost",
    "Échéancier": "Schedule",
    "Capital": "Principal",
    "Restant": "Remaining",
    "J’ai payé": "I paid",
    "Simulateur de prêt": "Loan calculator",
    "Suivre ce prêt": "Track this loan",
    "Suivre un prêt": "Track a loan",
    "Modifier le prêt": "Edit loan",
    "Résultat": "Result",
    "Note tes entrées et dépenses quelques semaines : Tsiaro te dira si cette mensualité passe.": "Record your income and expenses for a few weeks: Tsiaro will tell you if this instalment fits.",
    "Est-ce que ça passe ?": "Can you afford it?",
    "Ce qu’il te reste en moyenne chaque mois (3 derniers mois)": "What you have left on average each month (last 3 months)",
    "Après la mensualité": "After the instalment",
    "Aujourd’hui tu dépenses plus que tu ne gagnes : un prêt serait risqué.": "Right now you spend more than you earn: a loan would be risky.",
    "La mensualité prend une part raisonnable de ta marge.": "The instalment takes a reasonable share of your margin.",
    "C’est serré : garde une réserve pour les imprévus.": "It's tight: keep a reserve for emergencies.",
    "Trop lourd : allonge la durée, réduis le montant ou attends.": "Too heavy: lengthen the term, borrow less or wait.",
    "Simulateur d’épargne": "Savings calculator",
    "J’ai un objectif": "I have a goal",
    "J’épargne chaque mois": "I save every month",
    "Objectif": "Goal",
    "Déjà épargné": "Already saved",
    "Pour le": "By",
    "Je mets de côté chaque mois": "I put aside each month",
    "Pendant (mois)": "For (months)",
    "Écris ton objectif et la date.": "Type your goal and the date.",
    "À mettre de côté": "To put aside",
    "pendant": "for",
    "soit environ": "about",
    "semaine": "week",
    "Écris le montant mensuel et la durée.": "Type the monthly amount and the length.",
    "Tu auras": "You will have",
    "dont versements": "of which deposits",
    "intérêts": "interest",
    "Modifier le compte": "Edit account",
    "Nouveau compte": "New account",
    "Modifier le transfert": "Edit transfer",
    "Nouveau transfert": "New transfer",
    "Solde de mes comptes": "My accounts balance",
    "Solde cumulé de la semaine": "Cumulative balance this week",
    "Solde cumulé du mois": "Cumulative balance this month",
    "Choisis deux comptes différents": "Choose two different accounts",
    "Compte enregistré": "Account saved",
    "Comptes créés. Touche chaque compte pour mettre son vrai solde.": "Accounts created. Tap each one to enter its real balance.",
    "Crée au moins deux comptes": "Create at least two accounts",
    "Donne un nom au compte": "Give the account a name",
    "Indique la durée en mois": "Enter the length in months",
    "Indique le montant emprunté": "Enter the amount borrowed",
    "Mensualité enregistrée": "Instalment recorded",
    "Prêt enregistré": "Loan saved",
    "Transfert enregistré": "Transfer saved",
    "Écris le solde réel": "Type the real balance",
    "Solde ajusté": "Balance adjusted",
    "Solde vérifié ✓": "Balance checked ✓",
    "🗑 Effacer seulement l’argent (comptes et prêts compris)": "🗑 Delete money only (accounts and loans included)",
    "Effacer toutes tes dépenses, entrées, comptes et prêts ? Impossible de revenir en arrière.": "Delete all your expenses, income, accounts and loans? This cannot be undone.",
    "Mensualité : ": "Instalment: ",
    // 1.3.0
    "Comprimé": "Tablet",
    "Gélule": "Capsule",
    "Sirop": "Syrup",
    "Injection": "Injection",
    "Gouttes": "Drops",
    "Pommade": "Cream",
    "Inhalateur": "Inhaler",
    "Indifférent": "Any time",
    "À jeun": "Empty stomach",
    "Avant le repas": "Before meals",
    "Pendant le repas": "With food",
    "Après le repas": "After meals",
    "Rappel uniquement, suis les consignes de ton médecin.": "Reminder only, follow your doctor's instructions.",
    "Stock bas": "Low stock",
    "Pense à racheter tes médicaments.": "Remember to buy more of your medication.",
    "Prises du jour": "Today's doses",
    "Aucune prise prévue aujourd’hui.": "No doses planned today.",
    "Sauté": "Skipped",
    "Aucun médicament pour l’instant.": "No medication yet.",
    "Ajouter un médicament": "Add a medication",
    "Prises suivies": "Doses taken",
    "sur 7 jours": "over 7 days",
    "sur 30 jours": "over 30 days",
    "Stock": "Stock",
    "jours": "days",
    "Jusqu’au": "Until",
    "Exporter pour le médecin": "Export for the doctor",
    "Ces données restent sur cet appareil et ne sont jamais synchronisées.": "This data stays on this device and is never synced.",
    "Modifier le médicament": "Edit medication",
    "Nouveau médicament": "New medication",
    "Nom du médicament": "Medication name",
    "Ex. Metformine": "E.g. Metformin",
    "Dose": "Dose",
    "Ex. 1 comprimé, 10 unités": "E.g. 1 tablet, 10 units",
    "Forme": "Form",
    "Moment par rapport au repas": "Timing with meals",
    "Heures de prise": "Times to take it",
    "Ajouter une heure": "Add a time",
    "Fin (optionnel)": "End (optional)",
    "Stock restant (optionnel)": "Stock left (optional)",
    "Ex. 30": "E.g. 30",
    "Unités par prise": "Units per dose",
    "Consigne": "Instructions",
    "Ex. avec un grand verre d’eau": "E.g. with a large glass of water",
    "Donne le nom du médicament": "Enter the medication name",
    "Ajoute au moins une heure de prise": "Add at least one time",
    "La date de fin est avant le début": "The end date is before the start date",
    "Rappel médical enregistré": "Medication reminder saved",
    "Supprimer ce médicament et ses rappels ?": "Delete this medication and its reminders?",
    "pris ✓": "taken ✓",
    "sauté": "skipped",
    "pas encore renseigné": "not answered yet",
    "Pris": "Taken",
    "Tsiaro · Rappels médicaux": "Tsiaro · Medication reminders",
    "Période": "Period",
    "Médicament": "Medication",
    "Repas": "Meals",
    "Heures": "Times",
    "Prises suivies 30 j (%)": "Doses taken 30 d (%)",
    "Heure prévue": "Planned time",
    "Réponse à": "Answered at",
    "Non renseigné": "No answer",
    "Médicaments": "Medications",
    "Prises": "Doses",
    "Tsiaro-rappels-medicaux": "Tsiaro-medication",
    "Rappels médicaux": "Medication reminders",
    "Minuteur": "Timer",
    "En cours": "Running",
    "En pause": "Paused",
    "Annuler": "Cancel",
    "Pause": "Pause",
    "Reprendre": "Resume",
    "Démarrer": "Start",
    "Durée personnalisée (minutes)": "Custom duration (minutes)",
    "À la fin, une petite sonnerie et des vibrations jusqu’à ce que tu l’arrêtes.": "When it ends, a soft ringtone and vibration until you stop it.",
    "Fenêtre flottante": "Floating window",
    "Choisis une durée en minutes": "Choose a duration in minutes",
    "⏳ Minuteur terminé": "⏳ Timer finished",
    "Créneaux du planning": "Planner slots",
    "Taille du texte": "Text size",
    "Petit": "Small",
    "Moyen": "Medium",
    "Grand": "Large",
    "Sauvegarde automatique": "Automatic backup",
    "Chaque semaine, dans Téléchargements/Tsiaro": "Every week, in Downloads/Tsiaro",
    "Dernière": "Last",
    "🗑 Effacer seulement les rappels médicaux": "🗑 Delete medication reminders only",
    "Effacer tous tes rappels médicaux et leur historique ? Impossible de revenir en arrière.": "Delete all your medication reminders and their history? This cannot be undone.",
    "Planning · créneaux de 15 min": "Plan · 15-min slots",
    // navigation & headers
    'Jour': 'Today', 'Calendrier': 'Calendar', 'Argent': 'Money', 'Portefeuille': 'Wallet', 'Focus': 'Focus', 'Routines': 'Routines',
    'Bonjour': 'Good morning', 'Bon après-midi': 'Good afternoon', 'Bonsoir': 'Good evening',
    "Aujourd'hui": 'Today', 'Demain': 'Tomorrow', 'Hier': 'Yesterday', 'Revenir à aujourd’hui': 'Back to today',
    // day
    'Fait': 'Done', 'Dépensé': 'Spent', 'Reçu': 'Received', 'Sans heure': 'No time',
    'Argent du jour': "Today's money", '+ Ajouter': '+ Add', 'Planning · créneaux de 30 min': 'Plan · 30-min slots',
    'Touche un créneau pour ajouter une tâche, ou le bouton': 'Tap a slot to add a task, or the', '.': '.',
    // task sheet
    'Modifier la tâche': 'Edit task', 'Nouvelle tâche': 'New task', 'Ex. Marché de légumes': 'E.g. Vegetable market',
    'Date': 'Date', 'Horaire': 'Time', 'Avec heure': 'With time', 'Début': 'Start', 'Fin': 'End',
    'Rappel (alarme)': 'Reminder (alarm)', 'Priorité': 'Priority', 'Normale': 'Normal', 'Haute': 'High', 'Urgente': 'Urgent',
    'Sous-tâches / liste': 'Subtasks / list', 'Ajouter (ex. tomates, riz…)': 'Add (e.g. tomatoes, rice…)', 'Ajouter': 'Add',
    'Argent lié à cette tâche': 'Money linked to this task', '− Dépense': '− Expense', '+ Entrée': '+ Income',
    'Notes': 'Notes', 'Détails…': 'Details…', 'Supprimer': 'Delete', 'Enregistrer': 'Save',
    'Aucune sous-tâche.': 'No subtasks.', 'Ex. l’argent dépensé au marché.': 'E.g. money spent at the market.',
    'Total': 'Total', 'Rien pour l’instant.': 'Nothing yet.',
    'Donne un titre à la tâche': 'Give the task a title', 'Tâche enregistrée': 'Task saved',
    'Supprimer cette tâche ?': 'Delete this task?',
    'Pas de rappel': 'No reminder', "À l'heure": 'On time', '5 min avant': '5 min before', '10 min avant': '10 min before',
    '15 min avant': '15 min before', '30 min avant': '30 min before', '1 h avant': '1 h before',
    // money entry
    'Modifier': 'Edit', 'Nouvelle entrée': 'New income', 'Nouvelle dépense': 'New expense',
    'Dépense': 'Expense', 'Entrée d’argent': 'Income', 'Catégorie': 'Category', 'Libellé': 'Label',
    'Ex. légumes, taxi…': 'E.g. vegetables, taxi…', 'Heure': 'Time', 'Lier à une tâche (facultatif)': 'Link to a task (optional)',
    'Aucune': 'None', 'Indique un montant': 'Enter an amount', 'Entrée enregistrée': 'Income saved',
    'Dépense enregistrée': 'Expense saved', 'Supprimer cette opération ?': 'Delete this entry?',
    'Alimentation': 'Food', 'Transport': 'Transport', 'Logement': 'Housing', 'Santé': 'Health', 'Famille': 'Family',
    'Travail / Pro': 'Work / Business', 'Crédit / Internet': 'Phone / Internet', 'Sport': 'Sport', 'Loisirs': 'Leisure',
    'Autre': 'Other', 'Salaire': 'Salary', 'Vente': 'Sale', 'Client / Projet': 'Client / Project', 'Cadeau / Aide': 'Gift / Help',
    // calendar
    'Ouvrir le planning ›': 'Open the plan ›', 'Rien de prévu.': 'Nothing planned.', 'Argent ·': 'Money ·',
    // money views
    'Semaine': 'Week', 'Mois': 'Month', 'Dépenses par catégorie': 'Spending by category',
    'Aucune opération. Touche': 'No entries yet. Tap', 'pour noter une dépense ou une entrée.': 'to record an expense or income.',
    'Cette semaine': 'This week', 'Revenir à cette semaine': 'Back to this week', 'Récap de la semaine': 'Weekly recap',
    'Entrées': 'Income', 'Dépenses': 'Expenses', 'Solde': 'Balance',
    'Pas de dépenses la semaine dernière.': 'No expenses last week.',
    'Même niveau de dépenses que la semaine dernière.': 'Same spending as last week.',
    'Jour par jour': 'Day by day', 'Ce mois-ci': 'This month', 'Revenir à ce mois': 'Back to this month',
    'Bilan du mois': 'Monthly summary', 'Simulation': 'Simulation', 'Budget dépenses du mois': 'Monthly spending budget',
    'Entrées encore attendues': 'Income still expected', 'Ex. 800 000': 'E.g. 800,000', 'Ex. 500 000': 'E.g. 500,000',
    'Dépense moyenne par jour': 'Average spending per day', 'Dépenses prévues fin du mois': 'Expected spending by month end',
    'au rythme actuel': 'at the current pace', 'Solde prévu fin du mois': 'Expected balance at month end',
    'entrées + attendues − dépenses prévues': 'income + expected − expected spending',
    '⚠️ Budget déjà dépassé de': '⚠️ Budget already exceeded by',
    '⚠️ À ce rythme, ton budget sera épuisé vers le': '⚠️ At this pace, your budget runs out around day',
    '. Pour tenir :': '. To stay on track:', '/ jour': '/ day', '/ jour maximum.': '/ day maximum.', 'maximum.': 'maximum.',
    '✅ Tu es dans ton budget. Tu peux encore dépenser': "✅ You're within budget. You can still spend",
    'Et si je réduisais…': 'What if I cut…', 'Tu économiserais environ': "You'd save about",
    'sur le mois, soit': 'this month, that is', 'sur un an.': 'over a year.',
    'Note tes premières dépenses du mois pour voir la projection.': "Record this month's first expenses to see the forecast.",
    'Récap par semaine': 'Recap by week', 'Le fichier va dans Téléchargements/Tsiaro.': 'The file goes to Downloads/Tsiaro.',
    'Cours du jour': "Today's rates", 'Actualiser': 'Refresh', 'Convertisseur': 'Converter', 'Montant': 'Amount',
    'Cours indicatif du marché (ExchangeRate-API), pas le cours officiel BFM.': 'Indicative market rate (ExchangeRate-API), not the official BFM rate.',
    'Touche pour convertir': 'Tap to convert', 'Jamais téléchargé. Connecte-toi puis touche Actualiser.': 'Never downloaded. Go online, then tap Refresh.',
    'Cours mis à jour': 'Rates updated', 'Pas de connexion. Dernier cours gardé.': 'No connection. Last rates kept.',
    'Pas de connexion et aucun cours enregistré.': 'No connection and no saved rates.',
    // excel
    'Indicateur': 'Indicator', 'Total des entrées': 'Total income', 'Total des dépenses': 'Total expenses',
    'Budget prévu': 'Planned budget', 'Dépense moyenne / jour': 'Average spending / day',
    'Dépenses prévues fin de mois': 'Expected spending at month end', 'Solde prévu fin de mois': 'Expected balance at month end',
    'Part': 'Share', 'Entrées par catégorie': 'Income by category', 'Type': 'Type', 'Tâche liée': 'Linked task',
    'Entrée': 'Income', 'TOTAL': 'TOTAL', 'Solde du jour': 'Daily balance', 'Solde cumulé': 'Running balance',
    'Du': 'From', 'Au': 'To', 'Tâche': 'Task', 'Statut': 'Status', 'Sous-tâches faites': 'Subtasks done', 'À faire': 'To do',
    'Minutes de focus': 'Focus minutes', 'Résumé': 'Summary', 'Opérations': 'Entries', 'Par jour': 'By day',
    'Par semaine': 'By week', 'Tâches': 'Tasks',
    // routines
    'Tes routines': 'Your routines', 'Programme une fois, Tsiaro te le rappelle chaque jour choisi avec une alarme.': 'Set it once, Tsiaro reminds you on each chosen day with an alarm.',
    'Aucune routine pour l’instant.': 'No routines yet.', 'Créer l’exemple : réveil 05h, gym, conduite': 'Create the example: wake up 5am, gym, driving',
    '🔕 Pas de rappel': '🔕 No reminder', 'Modifier la routine': 'Edit routine', 'Nouvelle routine': 'New routine', 'Ex. Gym': 'E.g. Gym',
    'Jours': 'Days', 'Tous les jours': 'Every day', 'Lun–Ven': 'Mon–Fri', 'Week-end': 'Weekend',
    'Donne un nom à la routine': 'Give the routine a name', 'Choisis une heure de début': 'Pick a start time',
    'Choisis au moins un jour': 'Pick at least one day', 'Routine enregistrée': 'Routine saved', 'Supprimer cette routine ?': 'Delete this routine?',
    'Réveil': 'Wake up', 'Gym': 'Gym', 'Conduite': 'Driving', 'Routine du matin créée. Modifie-la à ton goût.': 'Morning routine created. Edit it as you like.',
    // focus
    'Pomodoro': 'Pomodoro', 'Chrono': 'Stopwatch', 'Concentration': 'Focus', 'Pause courte': 'Short break', 'Pause longue': 'Long break',
    '↺ Reset': '↺ Reset', '❚❚ Pause': '❚❚ Pause', '▶ Démarrer': '▶ Start', 'Passer ›': 'Skip ›', 'Je travaille sur…': "I'm working on…",
    'Rien de précis': 'Nothing specific', 'Focus aujourd’hui': 'Focus today', 'Sessions': 'Sessions',
    'Pomodoro terminé 🎉': 'Pomodoro done 🎉', 'Fin de la pause': 'Break is over', 'Bravo ! Prends une pause.': 'Well done! Take a break.',
    'On reprend le travail.': 'Back to work.', 'Session terminée. Pause !': 'Session done. Break time!', 'Pause terminée. Au travail !': 'Break over. Back to work!',
    '⚑ Tour': '⚑ Lap', 'Tours': 'Laps',
    // settings
    'Réglages': 'Settings', 'Ton prénom': 'Your first name', 'Ex. Jane Doe': 'E.g. Jane Doe', 'Le planning commence à': 'Plan starts at',
    'et finit à': 'and ends at', 'Rappel par défaut': 'Default reminder', 'Monnaie': 'Currency', 'Langue': 'Language',
    'Pomodoro (minutes)': 'Pomodoro (minutes)', 'Travail': 'Work', 'Pause longue tous les': 'Long break every',
    'Enregistrer les réglages': 'Save settings', 'Alarmes : vérification': 'Alarms: check-up',
    '🔔 Tester une alarme (dans 10 secondes)': '🔔 Test an alarm (in 10 seconds)', 'Sauvegarde': 'Backup',
    'Tes données restent sur cet appareil. Fais une sauvegarde de temps en temps (et avant de changer de téléphone). Tu peux aussi l’importer sur ta tablette pour copier tes données.':
      'Your data stays on this device. Make a backup now and then (and before changing phones). You can also import it on your tablet to copy your data.',
    '⬇ Exporter': '⬇ Export', '⬆ Importer': '⬆ Import', 'Réglages enregistrés': 'Settings saved',
    'Alarme dans 10 s. Tu peux verrouiller l’écran.': 'Alarm in 10 s. You can lock the screen.',
    'Test disponible dans l’app Android.': 'Test available in the Android app.',
    'La vérification se fait dans l’app Android.': 'The check-up runs in the Android app.',
    'Notifications autorisées': 'Notifications allowed', 'Alarmes à l’heure exacte': 'Exact-time alarms',
    'Alarme en plein écran': 'Full-screen alarm', 'Pas de limite batterie': 'No battery limit', 'Régler': 'Fix',
    'Démarrage automatique (Xiaomi / Redmi)': 'Autostart (Xiaomi / Redmi)',
    'Sur certains téléphones (Xiaomi, Tecno, Infinix, Samsung…), mets Tsiaro en « Pas de restriction » dans la batterie, sinon les alarmes peuvent être bloquées.':
      'On some phones (Xiaomi, Tecno, Infinix, Samsung…), set Tsiaro to "Unrestricted" in battery settings, or alarms may be blocked.',
    'Samsung : Paramètres > Batterie > Limites d’utilisation en arrière-plan > Applications jamais en veille > ajoute Tsiaro.':
      'Samsung: Settings > Battery > Background usage limits > Never sleeping apps > add Tsiaro.',
    'Xiaomi / Redmi : active « Démarrage automatique » et mets la batterie en « Pas de restrictions ».':
      'Xiaomi / Redmi: turn on "Autostart" and set battery to "No restrictions".',
    'Les montants déjà saisis ne sont pas convertis.': 'Amounts already entered are not converted.',
    // onboarding & fab
    'Bienvenue sur': 'Welcome to', 'Ton planning, tes tâches, ton argent et ton focus. Tout marche sans internet.': 'Your plan, tasks, money and focus. Everything works offline.',
    'Comment tu t’appelles ?': "What's your name?", 'Ton prénom': 'Your first name', 'Pour que les alarmes sonnent :': 'So alarms can ring:',
    'Autorise les notifications. Ensuite, teste une alarme dans les réglages ⚙️.': 'Allow notifications. Then test an alarm in settings ⚙️.',
    'Commencer': 'Start', 'Ajouter': 'Add', '📝 Une tâche': '📝 A task', '− Une dépense': '− An expense',
    '+ Une entrée d’argent': '+ Income', '↻ Une routine': '↻ A routine', 'Fichier non reconnu': 'File not recognised',
    'Rappel': 'Reminder', 'Effacer mes données': 'Delete my data', 'Données effacées': 'Data deleted',
    'Suppression définitive. Pense à exporter une sauvegarde avant.': 'Permanent deletion. Export a backup first.',
    '🗑 Effacer seulement l’argent': '🗑 Delete money only', '🗑 Effacer seulement les tâches et routines': '🗑 Delete tasks and routines only',
    '🗑 Tout effacer (remise à zéro)': '🗑 Delete everything (reset)',
    'Effacer toutes tes dépenses et entrées ? Impossible de revenir en arrière.': 'Delete all your expenses and income? This cannot be undone.',
    'Effacer toutes tes tâches, routines et sessions de focus ? Impossible de revenir en arrière.': 'Delete all your tasks, routines and focus sessions? This cannot be undone.',
    'Effacer TOUTES tes données et tes réglages ? Impossible de revenir en arrière.': 'Delete ALL your data and settings? This cannot be undone.',
    'Dernière confirmation : on efface vraiment ?': 'Last check: really delete?', 'Par catégorie': 'By category', 'Touche une catégorie': 'Tap a category', 'Fermer': 'Close', 'Pas encore de détails.': 'No details yet.', 'Routine': 'Routine',
    'fait ✓': 'done ✓', 'pas encore fait': 'not done yet', 'Thème': 'Theme', 'Sombre doux': 'Soft dark', 'Clair doux': 'Soft light',
    'Noir & or (contraste fort)': 'Black & gold (high contrast)', 'C\'est l\'heure !': "It's time!"
  };

  var PATTERNS = [
    [/^(Bonjour|Bon après-midi|Bonsoir) (.+?) · (.+)$/, function (m) { return tr(m[1]) + ' ' + m[2] + ' · ' + m[3]; }],
    [/^Semaine du (\d+) au (.+)$/, function (m) { return 'Week: ' + m[1] + ' – ' + m[2]; }],
    [/^▲ (\d+) % de dépenses par rapport à la semaine dernière$/, function (m) { return '▲ ' + m[1] + '% more spending than last week'; }],
    [/^▼ (\d+) % de dépenses par rapport à la semaine dernière\. Bien joué !$/, function (m) { return '▼ ' + m[1] + '% less spending than last week. Well done!'; }],
    [/^Budget : (.+)$/, function (m) { return 'Budget: ' + m[1]; }],
    [/^(\d+) % utilisé$/, function (m) { return m[1] + '% used'; }],
    [/^⬇ Exporter (.+) en Excel$/, function (m) { return '⬇ Export ' + m[1] + ' to Excel'; }],
    [/^(\d+) min de travail · (\d+) min de pause · pause longue de (\d+) min tous les (\d+) cycles\.$/, function (m) {
      return m[1] + ' min work · ' + m[2] + ' min break · ' + m[3] + ' min long break every ' + m[4] + ' cycles.'; }],
    [/^✓ J’ai payé la mensualité \((.+)\)$/, function (m) { return '✓ I paid the instalment (' + m[1] + ')'; }],
    [/^Enregistrer le paiement de la mensualité (.+)$/, function (m) { return 'Record payment of instalment ' + m[1]; }],
    [/^Exporter (.+) en Excel$/, function (m) { return 'Export ' + m[1] + ' to Excel'; }],
    [/^Tour (\d+)$/, function (m) { return 'Lap ' + m[1]; }],
    [/^(\d+) tâches · (\d+) opérations · (\d+) routines · (\d+) Ko$/, function (m) { return m[1] + ' tasks · ' + m[2] + ' entries · ' + m[3] + ' routines · ' + m[4] + ' KB'; }],
    [/^Tsiaro ([\d.]+) · Synchronisation : bientôt$/, function (m) { return 'Tsiaro ' + m[1] + ' · Sync: coming soon'; }],
    [/^Enregistré dans Téléchargements\/(.+)$/, function (m) { return 'Saved in Downloads/' + m[1]; }],
    [/^Enregistré : (.+)$/, function (m) { return 'Saved: ' + m[1]; }],
    [/^Fichier téléchargé : (.+)$/, function (m) { return 'File downloaded: ' + m[1]; }],
    [/^Import réussi : (\d+) ajout\(s\), (\d+) mise\(s\) à jour$/, function (m) { return 'Import done: ' + m[1] + ' added, ' + m[2] + ' updated'; }],
    [/^⏰ (.+)$/, function (m) { return '⏰ ' + tr(m[1]); }],
    [/^Tsiaro · Bilan (.+)$/, function (m) { return 'Tsiaro · Summary ' + m[1]; }],
    [/^Montant \((.+)\)$/, function (m) { return 'Amount (' + m[1] + ')'; }],
    [/^Entrée \((.+)\)$/, function (m) { return 'Income (' + m[1] + ')'; }],
    [/^Dépense \((.+)\)$/, function (m) { return 'Expense (' + m[1] + ')'; }],
    [/^Semaine (\d+)$/, function (m) { return 'Week ' + m[1]; }],
    [/^Mes notes \((\d+)\)$/, function (m) { return 'My notes (' + m[1] + ')'; }],
    [/^Mis à jour le (.+)$/, function (m) { return 'Updated ' + m[1]; }],
    [/^([−+]) (Une|Un) (.+)$/, function (m) { return m[0]; }]
  ];

  /* Malagasy (1.5.0). Built from Stéphan's corrected glossary (buttons in the infinitive: Hanampy, Hitahiry, Hamafa, Hanova).
   * Key = French text shown in the app. Anything missing stays in French. */
  var MG = {
    // navigation
    'Jour': 'Andro', 'Calendrier': 'Tetiandro', 'Argent': 'Vola', 'Focus': 'Mifantoka', 'Routines': 'Fahazarana', 'Notes': 'Fanamarihana',
    'Réglages': 'Fandrindrana', 'Guide d’utilisation': 'Torolalana', 'Comment ça marche ?': 'Ahoana no fampiasana azy ?',
    'Nouveautés de la version': 'Zava-baovao amin’ity dikan-teny ity', 'Bienvenue sur': 'Tonga soa eto amin’ny',
    'Comment tu t’appelles ?': 'Iza no anaranao ?', 'Ton prénom': 'Ny anaranao', 'Commencer': 'Hanomboka',
    'Ton planning, tes tâches, ton argent et ton focus. Tout marche sans internet.': 'Ny fandaharanao, ny lahasanao, ny volanao. Mandeha na tsy misy internet aza.',
    'Pour que les alarmes sonnent :': 'Mba haneno ny fanairana :',
    // greetings and time
    'Bonjour': 'Miarahaba', 'Bon après-midi': 'Miarahaba', 'Bonsoir': 'Miarahaba',
    "Aujourd'hui": 'Anio', 'Aujourd’hui': 'Anio', 'Demain': 'Rahampitso', 'Hier': 'Omaly', 'Revenir à aujourd’hui': 'Hiverina amin’ny anio',
    'Semaine': 'Herinandro', 'Cette semaine': 'Amin’ity herinandro ity', 'Mois': 'Volana', 'Ce mois-ci': 'Amin’ity volana ity',
    'Revenir à cette semaine': 'Hiverina amin’ity herinandro ity', 'Revenir à ce mois': 'Hiverina amin’ity volana ity',
    'an': 'taona', 'mois': 'volana', 'semaine': 'herinandro', 'jours': 'andro', 'Heure': 'Ora', 'Heures': 'Ora', 'Date': 'Marikandro',
    'Début': 'Fiandohana', 'Fin': 'Fiafarana', 'Tous les jours': 'Isan’andro', 'Lun–Ven': 'Alats.–Zoma', 'Week-end': 'Faran’ny herinandro',
    'Sans heure': 'Tsy voafaritra', 'Rien de prévu.': 'Tsy voafaritra mialoha.', 'Jours': 'Andro', 'Du': 'Nanomboka', 'Au': 'Hatramin’ny',
    'Période': 'Fotoana', 'Jusqu’au': 'Hatramin’ny', 'Pour le': 'Ho an’ny', 'pendant': 'mandritra ny',
    // buttons
    'Ajouter': 'Hanampy', '+ Ajouter': '+ Hanampy', 'Enregistrer': 'Hitahiry', 'Supprimer': 'Hamafa', 'supprimer': 'hamafa', 'Modifier': 'Hanova', 'modifier': 'hanova',
    'Annuler': 'Hanafoana', 'Fermer': 'Hanidy', 'Valider': 'Ekena', 'Démarrer': 'Hanomboka', 'Pause': 'Hiato', 'Reprendre': 'Hanohy',
    'Exporter': 'Avoaka', 'Importer': 'Hampiditra', '⬇ Exporter': '⬇ Avoaka', '⬆ Importer': '⬆ Hampiditra', 'Vérifier': 'Hanamarina',
    'Actualiser': 'Hanavao', 'Détails': 'Antsipiriany', 'Détails…': 'Antsipiriany…', 'Régler': 'Handrindra', 'Ouvrir le planning ›': 'Hanokatra ny fandaharana ›',
    'Passer ›': 'Handingana ›', 'Tout voir': 'Hijery ny rehetra', 'Ouvrir le jour': 'Hanokatra ny andro',
    // tasks
    'Tâche': 'Lahasa', 'Tâches': 'Lahasa', 'Une tâche': 'Lahasa iray', 'Nouvelle tâche': 'Lahasa vaovao', 'Modifier la tâche': 'Hanova ny lahasa',
    'Sous-tâches / liste': 'Zana-dahasa / lisitra', 'Aucune sous-tâche.': 'Tsy misy zana-dahasa.', 'Fait': 'Vita', 'À faire': 'Vao hatao',
    'Priorité': 'Fialohavana', 'Normale': 'Mahazatra', 'Haute': 'Ambony', 'Urgente': 'Maika', 'Horaire': 'Ora', 'Avec heure': 'Misy ora',
    'Rappel': 'Fampahatsiahivana', 'Rappel (alarme)': 'Fampahatsiahivana (fanairana)', 'Pas de rappel': 'Tsy misy hotsiahivina',
    'À l\'heure': 'Amin’ny ora', '5 min avant': '5 mn mialoha', '10 min avant': '10 mn mialoha', '15 min avant': '15 mn mialoha',
    '30 min avant': '30 mn mialoha', '1 h avant': '1 ora mialoha', 'Argent lié à cette tâche': 'Vola mifandray amin’ity lahasa ity',
    'Donne un titre à la tâche': 'Omeo lohateny ny lahasa', 'Tâche enregistrée': 'Voatahiry ny lahasa', 'Supprimer cette tâche ?': 'Hamafa ity lahasa ity ?',
    'Ex. Marché de légumes': 'Ohatra : Tsena legioma', 'Ajouter (ex. tomates, riz…)': 'Hanampy (ohatra : voatabia, vary…)', 'Rien pour l’instant.': 'Mbola tsy misy.',
    'Tâche liée': 'Lahasa mifandray', 'Lier à une tâche (facultatif)': 'Hampifandray amin’ny lahasa (tsy voatery)', 'Lié à': 'Mifandray amin’ny',
    'Statut': 'Toetra', 'Sous-tâches faites': 'Zana-dahasa vita', 'Fait ✓': 'Vita ✓',
    // money
    'Dépense': 'Fandaniana', 'Dépenses': 'Fandaniana', 'Entrée': 'Fidiram-bola', 'Entrées': 'Fidiram-bola', 'Entrée d’argent': 'Fidiram-bola',
    'Dépensé': 'Lany', 'Reçu': 'Voaray', 'Argent du jour': 'Vola anio', '− Dépense': '− Fandaniana', '+ Entrée': '+ Fidiram-bola',
    '− Une dépense': '− Fandaniana iray', '+ Une entrée d’argent': '+ Fidiram-bola iray', '↻ Une routine': '↻ Fahazarana iray',
    'Nouvelle entrée': 'Fidiram-bola vaovao', 'Nouvelle dépense': 'Fandaniana vaovao', 'Catégorie': 'Sokajy', 'Libellé': 'Fanoritsoritana',
    'Montant': 'Tambabidy', 'Solde': 'Ambim-bola', 'solde': 'ambim-bola', 'Compte': 'Kaonty', 'compte': 'kaonty', 'Comptes': 'Kaonty', 'comptes': 'kaonty',
    'Espèces': 'Vola an-tanana', 'Banque': 'Banky', 'Mobile money': 'Mobile money', 'Transfert': 'Famindram-bola', 'Frais': 'Sarany', 'frais': 'sarany',
    'Total': 'Tontaly', 'TOTAL': 'TONTALY', 'Budget': 'Tetibola', 'Épargne': 'Tahiry', 'Objectif': 'Tanjona', 'Cumul': 'Fitambarany',
    'Ajouter au cumul': 'Hanampy amin’ny fitambarany', 'Vérifier le solde': 'Hanamarina ny ambim-bola', 'Solde de départ': 'Ambim-bola iaingana',
    'Écart': 'Elanelana', 'Récap de la semaine': 'Fintin’ny herinandro', 'Par catégorie': 'Araka ny sokajy', 'Par compte': 'Araka ny kaonty',
    'Touche une catégorie': 'Tsindrio ny sokajy', 'Touche un compte': 'Tsindrio ny kaonty', 'Sans compte': 'Tsy misy kaonty',
    'Cours du jour': 'Sandam-bola anio', 'Convertisseur': 'Mpanova vola', 'Simulation': 'Fanehoana', 'Opérations': 'Fifanakalozana',
    'opérations': 'fifanakalozana', 'Mes comptes': 'Ny kaontiko', 'Mon argent total': 'Ny volako rehetra', 'Un autre compte': 'Kaonty hafa',
    'Nouveau compte': 'Kaonty vaovao', 'Modifier le compte': 'Hanova ny kaonty', 'Nouveau transfert': 'Famindram-bola vaovao',
    'Modifier le transfert': 'Hanova ny famindram-bola', 'Derniers transferts': 'Famindram-bola farany', 'Derniers mouvements': 'Fihetsika farany',
    'Mouvements': 'Fihetsika', 'De': 'Avy amin’ny', 'Vers': 'Mankany amin’ny', 'Nom': 'Anarana', 'Note': 'Fanamarihana',
    'Vérifié le': 'Nohamarinina ny', 'Vérifie tes soldes': 'Hamarino ny ambim-bolanao', 'Solde réel': 'Ambim-bola marina', 'Selon Tsiaro': 'Araka ny Tsiaro',
    'C’est juste, bravo ! ': 'Marina, arahabaina !', 'C’est juste, bravo !': 'Marina, arahabaina !', 'Entrées par catégorie': 'Fidiram-bola araka ny sokajy',
    'Dépenses par catégorie': 'Fandaniana araka ny sokajy', 'Jour par jour': 'Isan’andro', 'Bilan du mois': 'Fintin’ny volana',
    'Récap par semaine': 'Fintina isan-kerinandro', 'Solde du jour': 'Ambim-bola anio', 'Solde cumulé': 'Ambim-bola mitambatra',
    'Solde de mes comptes': 'Ambim-bolan’ny kaontiko', 'Indique un montant': 'Asio tambabidy', 'Entrée enregistrée': 'Voatahiry ny fidiram-bola',
    'Dépense enregistrée': 'Voatahiry ny fandaniana', 'Supprimer cette opération ?': 'Hamafa ity fifanakalozana ity ?', 'Opération supprimée': 'Voafafa',
    'Compte enregistré': 'Voatahiry ny kaonty', 'Transfert enregistré': 'Voatahiry ny famindram-bola', 'Transfert supprimé': 'Voafafa ny famindram-bola',
    'Supprimer ce transfert ?': 'Hamafa ity famindram-bola ity ?', 'Donne un nom au compte': 'Omeo anarana ny kaonty',
    'Vider le solde (le compte reste)': 'Hanala ny ambim-bola (mijanona ny kaonty)', 'Supprimer le compte entièrement': 'Hamafa tanteraka ny kaonty',
    'Solde ajusté': 'Voahitsy ny ambim-bola', 'Solde vérifié ✓': 'Voamarina ny ambim-bola ✓', 'Écris le solde réel': 'Soraty ny ambim-bola marina',
    'Aucune': 'Tsy misy', 'Aucun': 'Tsy misy', 'Type': 'Karazany', 'Part': 'Anjara', 'Résumé': 'Fintina', 'Par jour': 'Isan’andro', 'Par semaine': 'Isan-kerinandro',
    'Ex. légumes, taxi…': 'Ohatra : legioma, taxi…', 'Dollar canadien (CA$ · CAD)': 'Dolara kanadiana (CA$ · CAD)', 'Pas de connexion. Dernier cours gardé.': 'Tsy misy internet. Voatahiry ny sanda farany.',
    'Cours mis à jour': 'Voavao ny sandam-bola', 'Touche pour convertir': 'Tsindrio hanovana',
    // categories
    'Alimentation': 'Sakafo', 'Transport': 'Fitaterana', 'Logement': 'Fonenana', 'Santé': 'Fahasalamana', 'Famille': 'Fianakaviana',
    'Travail / Pro': 'Asa', 'Crédit / Internet': 'Fahana / Internet', 'Sport': 'Fanatanjahantena', 'Loisirs': 'Fialamboly', 'Autre': 'Hafa',
    'Salaire': 'Karama', 'Vente': 'Varotra', 'Client / Projet': 'Mpividy / Tetikasa', 'Cadeau / Aide': 'Fanomezana / Fanampiana', 'Remboursement de prêt': 'Famerenana trosa',
    // loans
    'Prêt': 'Trosa', 'Prêts': 'Trosa', 'Mes prêts': 'Ny trosako', 'Montant emprunté': 'Vola nindramina', 'Mensualité': 'Fandoa isam-bolana',
    'Intérêts': 'Zanabola', 'intérêts': 'zanabola', 'Taux annuel (%)': 'Tahan’ny zanabola isan-taona (%)', 'Capital': 'Renivola',
    'Reste à payer': 'Sisa tsy voaefa', 'Payé': 'Voaefa', 'J’ai payé la mensualité': 'Voaefako ny fandoa isam-bolana', 'Durée (mois)': 'Faharetany (volana)',
    'Échéancier': 'Tetiandrom-pandoavana', 'Simulateurs': 'Fanehoana', 'Simulateur de prêt': 'Fanehoana trosa', 'Simulateur d’épargne': 'Fanehoana tahiry',
    'Coût total': 'Sarany rehetra', 'Intérêts totaux': 'Zanabola rehetra', 'Capital restant': 'Renivola sisa', 'Restant': 'Sisa', 'Prochaine': 'Manaraka',
    'Mensualité en retard': 'Fandoa tara', 'J’ai payé': 'Voaefako', 'Suivre ce prêt': 'Hanaraka ity trosa ity', 'Suivre un prêt': 'Hanaraka trosa',
    'Modifier le prêt': 'Hanova ny trosa', 'Résultat': 'Valiny', 'Mon prêt': 'Ny trosako', 'Prêt enregistré': 'Voatahiry ny trosa', 'Mensualité enregistrée': 'Voatahiry ny fandoa',
    // health
    'Médicament': 'Fanafody', 'Médicaments': 'Fanafody', 'Rappels médicaux': 'Famerenam-pitsaboana', 'Dose': 'Fatra', 'Forme': 'Endrika',
    'Comprimé': 'Vaingana', 'Gélule': 'Hatrotro', 'Sirop': 'Ranoresy', 'Injection': 'Tsindrona', 'Gouttes': 'Tete', 'Pommade': 'Menaka ahosotra',
    'Inhalateur': 'Fofona', 'Indifférent': 'Na inona na inona', 'À jeun': 'Mbola tsy nihinana', 'Avant le repas': 'Alohan’ny sakafo',
    'Pendant le repas': 'Mandritra ny sakafo', 'Après le repas': 'Aorian’ny sakafo', 'Heures de prise': 'Ora fihinanam-panafody',
    'Pris': 'Nihinana', 'pris': 'nihinana', 'pris ✓': 'nihinana ✓', 'Sauté': 'Voadingana', 'sauté': 'voadingana', 'Stock': 'Tahiry', 'Consigne': 'Fepetra',
    'Exporter pour le médecin': 'Avoaka ho an’ny dokotera', 'Rappel uniquement, suis les consignes de ton médecin.': 'Fampahatsiahivana ihany, araho ny toromariky ny mpitsabo.',
    'Prises du jour': 'Fanafody anio', 'Aucune prise prévue aujourd’hui.': 'Tsy misy fanafody anio.', 'Ajouter un médicament': 'Hanampy fanafody',
    'Aucun médicament pour l’instant.': 'Mbola tsy misy fanafody.', 'Nouveau médicament': 'Fanafody vaovao', 'Modifier le médicament': 'Hanova ny fanafody',
    'Nom du médicament': 'Anaran’ny fanafody', 'Ajouter une heure': 'Hanampy ora', 'Stock bas': 'Ho lany ny tahiry', 'Médicament supprimé': 'Voafafa ny fanafody',
    'Rappel médical enregistré': 'Voatahiry', 'pas encore renseigné': 'mbola tsy voasoratra', 'Repas': 'Sakafo',
    // routines and focus
    'Routine': 'Fahazarana', 'Tes routines': 'Ny fahazaranao', 'Nouvelle routine': 'Fahazarana vaovao', 'Modifier la routine': 'Hanova ny fahazarana',
    'Aucune routine pour l’instant.': 'Mbola tsy misy fahazarana.', 'Routine enregistrée': 'Voatahiry ny fahazarana', 'Supprimer cette routine ?': 'Hamafa ity fahazarana ity ?',
    'fait ✓': 'vita ✓', 'pas encore fait': 'mbola tsy vita', 'Réveil': 'Famohamandry', 'Gym': 'Gym', 'Conduite': 'Fitondrana fiara',
    'Chrono': 'Fandrefifotoana', 'Minuteur': 'Fanisaminiotra', 'Concentration': 'Fifantohana', 'Pause courte': 'Fiatoana fohy', 'Pause longue': 'Fiatoana maharitra',
    'Tour': 'Fihodinana', 'Tours': 'Fihodinana', 'Je travaille sur…': 'Izaho dia miasa amin’ny…', 'Rien de précis': 'Tsy misy voafaritra', 'Sessions': 'Fotoana',
    'Focus aujourd’hui': 'Fifantohana anio', 'Session terminée. Pause !': 'Tapitra ny fotoana. Miatòna !', 'Minuteur terminé': 'Tapitra ny fanisaminiotra',
    'En cours': 'Mandeha', 'En pause': 'Miato', 'Fenêtre flottante': 'Varavarankely mitsingevana', 'Travail': 'Asa',
    // settings
    'Langue': 'Tenim-pirenena', 'Monnaie': 'Vola ampiasaina', 'Thème': 'Endrika', 'Sombre doux': 'Maizimaizina', 'Clair doux': 'Mazavazava',
    'Taille du texte': 'Haben’ny soratra', 'Petit': 'Kely', 'Moyen': 'Antonony', 'Grand': 'Lehibe', 'Sauvegarde automatique': 'Fitahirizana mandraki-tena',
    'Effacer mes données': 'Hamafa ny angom-bokatro', 'Notifications autorisées': 'Fanomezan-dalana hampilaza', 'Sauvegarde': 'Fitahirizana',
    'Enregistrer les réglages': 'Hitahiry ny fandrindrana', 'Réglages enregistrés': 'Voatahiry ny fandrindrana', 'Rappel par défaut': 'Fampahatsiahivana mahazatra',
    'Ex. Jane Doe': 'Ohatra : Jane Doe', 'Alarmes : vérification': 'Fanairana : fanamarinana', 'Créneaux du planning': 'Elanelan’ny fandaharana',
    // 1.5.0 bubbles and notes
    'Nouvelle note': 'Fanamarihana vaovao', 'Écrire une note': 'Hanoratra fanamarihana', 'Faire un dessin': 'Hanao sary', 'Mes notes': 'Ny fanamarihako',
    'Rechercher une note': 'Hitady fanamarihana', 'Aucune note trouvée.': 'Tsy nahitana fanamarihana.', 'Dessin': 'Sary', 'dessin': 'sary',
    'Aucune note pour l’instant. Touche + pour écrire ou dessiner.': 'Mbola tsy misy fanamarihana. Tsindrio + hanoratra na hanao sary.',
    'Note sans titre': 'Fanamarihana tsy misy lohateny', 'Dessin sans titre': 'Sary tsy misy lohateny', 'Titre': 'Lohateny',
    'Supprimer cette note ?': 'Hamafa ity fanamarihana ity ?', 'Note supprimée': 'Voafafa ny fanamarihana', 'Supprimer ce dessin ?': 'Hamafa ity sary ity ?',
    'Dessin supprimé': 'Voafafa ny sary', 'Sélectionne d’abord le texte à surligner': 'Safidio aloha ny soratra hasiana loko', 'Écris ici…': 'Soraty eto…',
    'Livre': 'Boky', 'Manuscrite': 'Sora-tanana', 'Uni': 'Tsotra', 'Pointillé': 'Teboka', 'Quadrillé': 'Efajoro',
    'Stylo': 'Penina', 'Feutre': 'Marika', 'Surligneur': 'Loko manazava', 'Gomme': 'Famafa', 'Formes': 'Endrika', 'Texte': 'Soratra', 'Déplacer': 'Hamindra',
    'Épaisseur': 'Hateviana', 'Exporter en image': 'Avoaka ho sary', 'Avec le fond': 'Miaraka amin’ny ambadika', 'Fond uni (pour WhatsApp)': 'Ambadika tsotra (ho an’ny WhatsApp)',
    'Le dessin est vide': 'Tsy misy na inona na inona ny sary', 'Trait droit': 'Tsipika mahitsy', 'Rectangle': 'Efamira', 'Rond': 'Boribory',
    'autre': 'hafa', 'autres': 'hafa', 'Tâche · ': 'Lahasa · '
  };
  var MG_PATTERNS = [
    [/^(Bonjour|Bon après-midi|Bonsoir) (.+?) · (.+)$/, function (m) { return 'Miarahaba ' + m[2] + ' · ' + m[3]; }],
    [/^Semaine (\d+)$/, function (m) { return 'Herinandro ' + m[1]; }],
    [/^Montant \((.+)\)$/, function (m) { return 'Tambabidy (' + m[1] + ')'; }],
    [/^Entrée \((.+)\)$/, function (m) { return 'Fidiram-bola (' + m[1] + ')'; }],
    [/^Dépense \((.+)\)$/, function (m) { return 'Fandaniana (' + m[1] + ')'; }],
    [/^Tour (\d+)$/, function (m) { return 'Fihodinana ' + m[1]; }],
    [/^Enregistré dans Téléchargements\/(.+)$/, function (m) { return 'Voatahiry ao amin’ny Téléchargements/' + m[1]; }],
    [/^Mes notes \((\d+)\)$/, function (m) { return 'Ny fanamarihako (' + m[1] + ')'; }],
    [/^Fichier téléchargé : (.+)$/, function (m) { return 'Rakitra voaray : ' + m[1]; }],
    [/^Enregistré : (.+)$/, function (m) { return 'Voatahiry : ' + m[1]; }]
  ];
  var MG_MONTHS = ['Janoary', 'Febroary', 'Martsa', 'Aprily', 'Mey', 'Jona', 'Jolay', 'Aogositra', 'Septambra', 'Oktobra', 'Novambra', 'Desambra'];
  var MG_DAYS = ['Alahady', 'Alatsinainy', 'Talata', 'Alarobia', 'Alakamisy', 'Zoma', 'Sabotsy'];
  /** Date text in the chosen language. Malagasy is written by hand (Android has no Malagasy dates). */
  function fmtDate(d, o) {
    o = o || {};
    if (LANG !== 'mg') return d.toLocaleDateString(LANG === 'en' ? 'en-GB' : 'fr-FR', o);
    var p = [];
    if (o.weekday) p.push(o.weekday === 'long' ? MG_DAYS[d.getDay()] : MG_DAYS[d.getDay()].slice(0, 3));
    if (o.day) p.push(o.day === '2-digit' ? ('0' + d.getDate()).slice(-2) : String(d.getDate()));
    if (o.month) p.push(o.month === 'long' ? MG_MONTHS[d.getMonth()] : o.month === 'short' ? MG_MONTHS[d.getMonth()].slice(0, 3) : ('0' + (d.getMonth() + 1)).slice(-2));
    if (o.year) p.push(String(d.getFullYear()));
    return p.join(' ');
  }

  function tr(s) {
    if (LANG === 'mg') return trMg(s);
    if (LANG !== 'en' || s == null) return s;
    var str = String(s), key = str.trim();
    if (!key) return str;
    var out = null;
    if (Object.prototype.hasOwnProperty.call(EN, key)) out = EN[key];
    else {
      for (var i = 0; i < PATTERNS.length; i++) {
        var m = key.match(PATTERNS[i][0]);
        if (m) { out = PATTERNS[i][1](m); break; }
      }
    }
    if (out === null) return str;
    var lead = str.match(/^\s*/)[0], trail = str.match(/\s*$/)[0];
    return lead + out + trail;
  }

  function trMg(s) {
    if (s == null) return s;
    var str = String(s), key = str.trim();
    if (!key) return str;
    var out = null;
    if (Object.prototype.hasOwnProperty.call(MG, key)) out = MG[key];
    else for (var i = 0; i < MG_PATTERNS.length; i++) { var m = key.match(MG_PATTERNS[i][0]); if (m) { out = MG_PATTERNS[i][1](m); break; } }
    if (out === null) return str;
    return str.match(/^\s*/)[0] + out + str.match(/\s*$/)[0];
  }
  // the note editor holds the user's own words: never translate inside it
  function mine(n) { var e = n.nodeType === 1 ? n : n.parentNode; return !!(e && e.closest && e.closest('[data-notr]')); }

  function translateNode(root) {
    if (LANG === 'fr' || !root || mine(root)) return;
    if (root.nodeType === 3) {
      var v = tr(root.nodeValue);
      if (v !== root.nodeValue) root.nodeValue = v;
      return;
    }
    if (root.nodeType !== 1) return;
    if (root.hasAttribute && root.hasAttribute('placeholder')) {
      var p = tr(root.getAttribute('placeholder'));
      if (p !== root.getAttribute('placeholder')) root.setAttribute('placeholder', p);
    }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false), n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) {
        if (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) continue;
        if (mine(n)) continue;
        var t = tr(n.nodeValue);
        if (t !== n.nodeValue) n.nodeValue = t;
      } else if (n.hasAttribute('placeholder')) {
        var ph = tr(n.getAttribute('placeholder'));
        if (ph !== n.getAttribute('placeholder')) n.setAttribute('placeholder', ph);
      }
    }
  }

  function start() {
    if (LANG === 'fr') return;
    document.documentElement.lang = LANG;
    translateNode(document.body);
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'characterData') translateNode(m.target);
        else m.addedNodes.forEach(function (n) { translateNode(n); });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  global.I18N = {
    lang: LANG,
    locale: LANG === 'en' ? 'en-GB' : 'fr-FR',
    tr: tr,
    date: fmtDate,
    start: start,
    dayLetters: LANG === 'en' ? ['S', 'M', 'T', 'W', 'T', 'F', 'S'] : LANG === 'mg' ? ['A', 'A', 'T', 'A', 'A', 'Z', 'S'] : ['D', 'L', 'M', 'M', 'J', 'V', 'S']
  };
})(window);
