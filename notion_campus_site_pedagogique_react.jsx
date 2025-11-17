import React from "react";

export default function NotionCampusSite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">NC</div>
            <div>
              <h1 className="text-xl font-semibold">NotionCampus</h1>
              <p className="text-sm text-gray-500">Dossier pédagogique — Philosophie & notions</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-4 text-sm">
            <a href="#accueil" className="px-3 py-2 hover:bg-gray-100 rounded">Accueil</a>
            <a href="#notions" className="px-3 py-2 hover:bg-gray-100 rounded">Notions clés</a>
            <a href="#philosophes" className="px-3 py-2 hover:bg-gray-100 rounded">Philosophes</a>
            <a href="#liberte-loi" className="px-3 py-2 hover:bg-gray-100 rounded">Liberté & Loi</a>
            <a href="#methodo" className="px-3 py-2 hover:bg-gray-100 rounded">Méthodologie</a>
            <a href="#fiches" className="px-3 py-2 hover:bg-gray-100 rounded">Fiches</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 grid gap-8">
        {/* Hero / Accueil */}
        <section id="accueil" className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="md:flex md:items-center md:gap-8">
            <div className="flex-1">
              <h2 className="text-2xl font-bold">La liberté consiste-t-elle à se libérer des lois ?</h2>
              <p className="mt-3 text-gray-700">Dossier synthétique pour réviser un sujet de dissertation. Retrouvez ici : notions clés, citations brèves, rappels méthodologiques et petites fiches sur les auteurs essentiels. Le contenu est organisé pour vous permettre d'appuyer vos exposés et vos copies sans tout révéler d'un seul bloc.</p>
              <div className="mt-4 flex gap-3">
                <a href="#liberte-loi" className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm">Aller à Liberté & Loi</a>
                <a href="#methodo" className="px-4 py-2 border border-gray-200 rounded-md text-sm">Méthodologie</a>
              </div>
            </div>
            <aside className="mt-6 md:mt-0 w-full md:w-80 p-4 bg-indigo-50 rounded-lg">
              <h3 className="text-sm font-semibold text-indigo-700">Mini-intro</h3>
              <p className="mt-2 text-sm text-gray-700">La liberté est souvent vue comme l'absence de contrainte. Ce dossier explore pourquoi des lois peuvent à la fois limiter et garantir la liberté réelle.</p>
            </aside>
          </div>
        </section>

        {/* Notions clés */}
        <section id="notions" className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h4 className="font-semibold">Liberté (définitions)</h4>
            <ul className="mt-3 text-sm text-gray-700 space-y-2">
              <li><strong>Liberté négative :</strong> absence d'empêchements (Berlin).</li>
              <li><strong>Liberté positive :</strong> capacité d'agir selon sa propre raison (Aristote, Rousseau, Kant).</li>
              <li><strong>Autonomie :</strong> se donner à soi-même la loi (Kant).</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h4 className="font-semibold">Loi (nature et fonctions)</h4>
            <p className="mt-3 text-sm text-gray-700">Règles instituées pour organiser la vie collective : protéger les droits, garantir la sécurité, définir la justice. La loi peut apparaître comme contrainte mais aussi comme garantie des libertés.</p>
            <div className="mt-3 text-xs text-gray-500">Encadré : la différence entre règle morale et loi civile.</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h4 className="font-semibold">État de nature</h4>
            <p className="mt-3 text-sm text-gray-700">Concept utilisé par Hobbes, Locke ou Rousseau pour penser la transition entre vie sans règles et vie politique organisée. Sert à montrer pourquoi une règle commune peut être nécessaire.</p>
          </div>
        </section>

        {/* Philosophes */}
        <section id="philosophes" className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">Philosophes essentiels (fiches courtes)</h3>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <article className="p-4 border rounded-lg">
              <h5 className="font-semibold">Thomas Hobbes (1588–1679)</h5>
              <p className="mt-2 text-sm text-gray-700">Pense l'état de nature comme une guerre de tous contre tous. La loi et le Léviathan sont nécessaires pour garantir la sécurité et éviter que la liberté ne se retourne en domination.</p>
              <div className="mt-2 text-xs text-gray-500">Citation courte : « life... brutish and short. »</div>
            </article>

            <article className="p-4 border rounded-lg">
              <h5 className="font-semibold">Jean-Jacques Rousseau (1712–1778)</h5>
              <p className="mt-2 text-sm text-gray-700">Introduit la notion de volonté générale et affirme qu'obéir à la loi qu'on s'est prescrite est être libre.</p>
              <div className="mt-2 text-xs text-gray-500">Formule-clé : « L'obéissance à la loi qu'on s'est prescrite est liberté. »</div>
            </article>

            <article className="p-4 border rounded-lg">
              <h5 className="font-semibold">Immanuel Kant (1724–1804)</h5>
              <p className="mt-2 text-sm text-gray-700">La liberté est autonomie rationnelle : agir selon des maximes que la raison peut vouloir comme loi universelle.</p>
              <div className="mt-2 text-xs text-gray-500">Rappel : moralité fondée sur la raison, non sur l'empirique.</div>
            </article>

            <article className="p-4 border rounded-lg">
              <h5 className="font-semibold">Spinoza & Montesquieu</h5>
              <p className="mt-2 text-sm text-gray-700">Spinoza lie liberté et raison ; Montesquieu insiste sur les institutions qui limitent l'arbitraire et protègent la paix civile.</p>
            </article>

            <article className="p-4 border rounded-lg">
              <h5 className="font-semibold">Isaiah Berlin (XXe)</h5>
              <p className="mt-2 text-sm text-gray-700">Introduit la distinction liberté négative / liberté positive, utile pour analyser le débat loi/liberté.</p>
            </article>

            <article className="p-4 border rounded-lg">
              <h5 className="font-semibold">Autres à connaître</h5>
              <p className="mt-2 text-sm text-gray-700">Aristote (éthique de la vertu), Locke (droits naturels), Hannah Arendt (politique et espace public).</p>
            </article>
          </div>
        </section>

        {/* Section centrale: liberté & loi (dispersée) */}
        <section id="liberte-loi" className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold">Liberté & loi — Aperçu</h3>
            <p className="mt-3 text-gray-700 text-sm">La question « La liberté consiste-t-elle à se libérer des lois ? » invite à distinguer différentes acceptions de la liberté. La loi apparaît, au premier abord, comme une limite ; mais elle est aussi ce qui permet à tous d'exercer leur liberté de façon stable.</p>

            <div className="mt-4">
              <h4 className="font-semibold">Point Hobbes</h4>
              <p className="text-sm text-gray-700">Sans règle commune, la liberté de l'un menace celle de l'autre : d'où la nécessité d'un pouvoir pour garantir la sécurité.</p>
            </div>

            <div className="mt-4">
              <h4 className="font-semibold">Point Rousseau</h4>
              <p className="text-sm text-gray-700">La loi démocratique, si elle exprime la volonté générale, est l'expression de la liberté collective : on est libre en obéissant à des lois qu'on a contribué à établir.</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold">Exemples & petites fiches</h3>
            <ul className="mt-3 space-y-3 text-sm text-gray-700">
              <li><strong>Ex. historique :</strong> Les limites de vitesse protègent la liberté de circuler en sécurité.</li>
              <li><strong>Ex. éthique :</strong> La liberté d'expression équilibrée par des lois contre la diffamation.</li>
              <li><strong>Note rapide :</strong> Kant voit la loi morale comme une forme d'autonomie, non comme servitude.</li>
            </ul>
            <div className="mt-4 text-xs text-gray-500">Astuce : placez ces exemples discrètement dans vos copies pour montrer que vous savez illustrer la théorie.</div>
          </div>
        </section>

        {/* Méthodologie */}
        <section id="methodo" className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">Méthodologie : réussir la dissertation</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold">Introduction</h4>
              <p className="text-sm text-gray-700">Accroche, définition des termes, problématique, annonce de plan. Exemple d'accroche : une opposition entre liberté naturelle et contraintes sociales.</p>
            </div>
            <div>
              <h4 className="font-semibold">Développement</h4>
              <p className="text-sm text-gray-700">S'appuyer sur des auteurs : Hobbes pour l'état de nature, Rousseau sur la volonté générale, Kant pour l'autonomie. Variez les points de vue et illustrez.</p>
            </div>
            <div>
              <h4 className="font-semibold">Conclusion</h4>
              <p className="text-sm text-gray-700">Ne pas tomber dans le résumé : proposer une synthèse et une ouverture — par ex. la question de la justice sociale.</p>
            </div>
            <div>
              <h4 className="font-semibold">Conseils pratiques</h4>
              <ul className="text-sm text-gray-700 space-y-2 mt-2">
                <li>Ne noie pas la copie sous les citations — utilisez-en 1 ou 2 courtes.</li>
                <li>Disposez les auteurs dans différentes parties pour montrer l'étendue de votre culture.</li>
                <li>Relisez pour vérifier la cohérence et la progression argumentative.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Fiches / Mini-ressources dispersées */}
        <section id="fiches" className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">Fiches rapides & encadrés</h3>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h6 className="font-semibold">Fiche : Hobbes (en bref)</h6>
              <p className="text-sm text-gray-700 mt-2">État de nature dangereux — contrat social pour sécurité — souverain puissant.</p>
            </div>

            <div className="p-4 border rounded-lg">
              <h6 className="font-semibold">Fiche : Rousseau (en bref)</h6>
              <p className="text-sm text-gray-700 mt-2">Volonté générale — loi comme expression de la liberté collective — citoyenneté.</p>
            </div>

            <div className="p-4 border rounded-lg">
              <h6 className="font-semibold">Fiche : Kant (en bref)</h6>
              <p className="text-sm text-gray-700 mt-2">Autonomie morale — agir selon des maximes universalisables — dignité humaine.</p>
            </div>

            <div className="p-4 border rounded-lg">
              <h6 className="font-semibold">Mini-encadré : citations utiles</h6>
              <p className="text-sm text-gray-700 mt-2">Deux citations courtes à garder : Rousseau (phrase clé sur la loi qu'on s'est prescrite) ; Kant (formulation courte sur l'autonomie).</p>
            </div>

            <div className="p-4 border rounded-lg">
              <h6 className="font-semibold">Boîte à outils</h6>
              <p className="text-sm text-gray-700 mt-2">Modèles d'accroches, comment insérer une citation, transition types, plan-type pour un sujet dialectique.</p>
            </div>

            <div className="p-4 border rounded-lg">
              <h6 className="font-semibold">Exercices</h6>
              <p className="text-sm text-gray-700 mt-2">Rédigez une introduction de 10 lignes ; identifiez la thèse, l'antithèse, la synthèse pour un court texte fourni.</p>
            </div>
          </div>
        </section>

        {/* Aller plus loin */}
        <section className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold">Aller plus loin</h3>
          <p className="mt-3 text-sm text-gray-700">Bibliographie sélective, suggestions de lectures et pistes pour approfondir : extraits de Rousseau, Kant, textes contemporains sur la liberté et la loi, articles de synthèse.</p>
          <div className="mt-4 text-xs text-gray-500">Astuce : utilisez ces ressources pour étoffer vos copies et varier les références.</div>
        </section>
      </main>

      <footer className="mt-10 bg-white border-t">
        <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>NotionCampus — Dossier pédagogique (exemple)</div>
          <div className="flex gap-4">
            <a className="hover:underline">Mentions légales</a>
            <a className="hover:underline">Contact</a>
            <a className="hover:underline">Crédits</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
