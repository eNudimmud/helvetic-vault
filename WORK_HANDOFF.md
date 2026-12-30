# Reprise

Lire CHECKPOINT.json puis STATUS.md. Comparer la branche et son arbre avec GitHub avant toute écriture. Le SHA du checkpoint est le dernier commit distant **avant** son enregistrement. Vérifier les éventuels commits suivants. Ne jamais forcer la branche.

Partir du site Astro existant. Maintenir la langue dans l’URL, les liens partagés, les tarifs et les quatre parcours, le diagnostic de 45 minutes, le questionnaire, le contact par messagerie et le moteur E*NKI. Préserver les visuels Helvetia et les polices locales. Aucune donnée ou logique privée à importer. Ne publier aucune disponibilité sans configuration du propriétaire.

Reproduire Pages avec Node 24, npm ci puis SITE_URL=https://enudimmud.github.io BASE_PATH=/helvetic-vault npm run build. Tester aussi à la racine. Les paramètres publics sont dans src/site.config.ts.

## Source de l’Académie

[Hermes Agent 5b2b571](https://github.com/NousResearch/hermes-agent/tree/5b2b57121b7137be4652669353c03e3dfacb1f6a) a été étudié dans apps/docs/content/en/user-guide/features/{skills,cron}.md, developer-guide/creating-skills.md, agent/skill_utils.py, tools/skills_tool.py, hermes_cli/subcommands/cron.py, hermes_cli/cron.py et cron/{jobs,scheduler}.py. Le chemin vise le profil par défaut. Le déclenchement manuel est réel et la passerelle doit être active pour un agent. Le JSON de lecture est un aide-mémoire. Seuls le fichier SKILL.md et les commandes visent Hermes.

Exécuter scripts/academy.py avec Python Playwright, Chromium et HERMES_SOURCE pointant vers les sources de confiance de cette révision avec leurs dépendances. Le contrôle importe les vrais parseurs, sans créer de routine. Sans HERMES_SOURCE, seuls le navigateur et le découpage de la commande sont contrôlés.

## Recette et limites

La [PR 8](https://github.com/eNudimmud/helvetic-vault/pull/8) part de main 2ee4459. La première recette s’est arrêtée à l’installation de Chromium sur Ubuntu 26.04. Le profil Ubuntu 24.04 a passé [la recette suivante](https://github.com/eNudimmud/helvetic-vault/actions/runs/52767525305). Contrôler le dernier SHA lors de chaque ajout. La procédure de déploiement et de retour arrière est dans le [README](README.md). Les changements documentaires seuls laissent le dernier artefact public en place.

L’agenda monopropriétaire est vérifiable en local selon [la procédure](booking/README.md). En production, conserver le contact manuel jusqu’à obtention d’un hébergement persistant, d’une identité administrative, du relais SMTP et des paramètres confirmés du propriétaire. Vérifier les notices applicables, notamment l’identité complète, les lieux de traitement et les durées retenues. Les champs IDE et TVA fournis sont vides. Aucune inscription en cours n’est déduite de cette absence. Les données, secrets et droits d’autres projets restent séparés.
