from app.db.mongo import get_mongo
from app.schemas.accueil_cours_card import AccueilCoursCardIn
from pymongo.database import Database

DEFAULT_ACCUEIL_COURS_CARDS: list[AccueilCoursCardIn] = [
    AccueilCoursCardIn(
        nameCours="HTML",
        why="HTML est le squelette du site. C'est grâce à ça que l'on structure les informations qui vont s'afficher. Ce n'est pas un langage de programmation à proprement parler mais un langage de balisage. Cela signifie qu'il se base sur des balises qu'on ouvre et ferme. Même si c'est utilisé depuis le début du web, il reste toujours d'actualité. Sans comprendrece langage, il est impossible de créer un site même avec les framework courant REACT et Angular.",
        where="MDN est la référence pour la documentation de HTML. Toutes les balises sont répertoriées et il permet de tester directement pour mieux comprendre.",
        how="L'apprentissage de l'html est peu fun sans le CSS. En effet le html pur affiche du text noir sur fond blanc. Il est plus interessant est donc de l'apprendre en même temps que le css. Il est évident que la pratique reste la meilleure méthode pour retenir.",
        rules="Pour la plus part des balises retient : 'Quand tu l'ouvres, tu la fermes!' Le référencement sur google actuellement, se base sur les pages HTML. Il faut donc en prendre soin. S'il y a un grand nombre de balises c'est qu'elles sont toutes utiles! N'utilises pas que des 'div' mais soit précis!",
    ),
    AccueilCoursCardIn(
        nameCours="CSS",
        why="CSS est l'architèque d'intérieur de votre page. Cela permet de styliser votre site et de le rendre responsive (Qui s'adapte à toutes les tailles d'écran).",
        where="MDN est la référence pour la documentation de CSS. Toutes les structures et possibilités sont répertoriées sur ce site.",
        how="Faites une page basique en html et amusez vous ! Crées des choses immondes ou magnifiques mais le principal c'est de pratiquer.",
        rules="Ne jamais oublier d'importer le fichier CSS dans la page html. Pensez à regrouper les éléments qui ont le même style dans des classes. Organisez proprement et commentez ce que vous faite.",
    ),
    AccueilCoursCardIn(
        nameCours="GIT",
        why="Git est un système de versonnage, c'est à dire qu'il sauvegarde le code avec toutes les modifications. Github quand a lui permet de sauvegarder les versions dans un cloud et donc rend le partage accessible.",
        where="Github à son propre site de documentation : https://docs.github.com/fr",
        how="L'apprentissage se fera au fur et à mesure en sauvegardant de façon régulière",
        rules="Toutes les modifications doivent être sauvegarder. Il vaut mieux trop d'envoie que de perdre son code. Soyez claire dans les messages envoyés dans les sauvegardes.",
    ),
]


def seed_accueil_cours_cards(db: Database) -> None:
    collection = db["accueil_cours_cards"]
    collection.create_index("nameCours", unique=True)

    for card in DEFAULT_ACCUEIL_COURS_CARDS:
        data = card.model_dump(mode="json")
        collection.update_one(
            {"nameCours": data["nameCours"]},
            {"$setOnInsert": data},
            upsert=True,
        )


if __name__ == "__main__":
    mongo_db = next(get_mongo())
    seed_accueil_cours_cards(mongo_db)
