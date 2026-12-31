import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'kernel',
  title: t('Different orders, same delivery', 'Commandes différentes, même livraison', '注文を変えても同じ届き方'),
  subtitle: t(
    'Trade crates, track two totals and discover which changes disappear from a ledger.',
    'Échangez des caisses, suivez deux totaux et découvrez quels changements disparaissent du registre.',
    '箱を交換し、二つの合計を追い、記録に残らない変更を探します。',
  ),
  lessons: [
    {
      id: 'exchange',
      title: t('Trade four for six', 'Échanger quatre contre six', '4 個箱と 6 個箱の交換'),
      references: ['ImageBasis', 'IntegerLinearSolve'],
      expression: '{ImageBasis[{{4,6}}],IntegerLinearSolve[{{4,6}},{2}]}',
      steps: [
        {
          heading: t('Two crate sizes', 'Deux formats de caisse', '二つの箱の大きさ'),
          body: t(
            'A warehouse moves crates of four or six bottles. A delivery adds a crate and a return subtracts one. The ledger records only the net change in bottles. Two fours and one six add fourteen.',
            'Un dépôt déplace des caisses de quatre ou six bouteilles. Une livraison ajoute une caisse et un retour en retire une. On note seulement le solde en bouteilles. Deux petites et une grande donnent quatorze.',
            '倉庫では 4 本箱と 6 本箱を扱います。入荷は加算、返品は減算。記録するのは本数の増減だけです。4 本箱二つと 6 本箱一つで 14 本増えます。',
          ),
          formula: '4\\cdot2+6\\cdot1=14',
        },
        {
          heading: t('Change by just two', 'Gagner seulement deux', '2 本だけ増やす'),
          body: t(
            'Return one four and receive one six. The net gain is two. The solution (−1, 1) uses a negative count for the return.',
            'Renvoyons une caisse de quatre et recevons une de six. Le gain est de deux. Dans la solution (−1, 1), le signe négatif indique le retour.',
            '4 本箱一つを返して 6 本箱一つを受け取ると、差は 2 本。解 (−1, 1) の負号は返品を表します。',
          ),
          formula: '4(-1)+6(1)=2',
        },
        {
          heading: t('Find every possible total', 'Trouver tous les soldes', '可能な合計を全部探す'),
          body: t(
            'Repeat that trade or reverse it to get every even change. Odd changes are impossible because both crate sizes are even. The set of outputs is the image. ImageBasis finds two as its single building block.',
            'Répétons l’échange ou son inverse pour obtenir tout solde pair. Les deux tailles étant paires, aucun solde impair ne convient. L’ensemble des résultats est l’image. ImageBasis donne deux pour unique générateur de base.',
            'この交換を繰り返すか逆にすれば、すべての偶数が作れます。両方とも偶数なので奇数は作れません。この出力の集合が像です。ImageBasis はその基底として 2 を返します。',
          ),
          formula: '\\{4a+6b:a,b\\in\\mathbb Z\\}=2\\mathbb Z',
        },
      ],
    },
    {
      id: 'invisible',
      title: t('What the ledger misses', 'Ce que le registre ignore', '記録に残らない変化'),
      references: ['IntegerKernel', 'Dot'],
      expression: '{IntegerKernel[{{4,6}}],Dot[{{4,6}},{{-3},{2}}]}',
      steps: [
        {
          heading: t('Swap twelve for twelve', 'Échanger douze contre douze', '12 本と 12 本を交換する'),
          body: t(
            'Return three crates of four and receive two crates of six. The bottles balance exactly. All orders with zero net effect form the kernel.',
            'Renvoyons trois caisses de quatre et recevons deux caisses de six. Les bouteilles s’équilibrent exactement. Les commandes de bilan nul forment le noyau.',
            '4 本箱三つを返し、6 本箱二つを受け取ると、増減は 0 本です。結果が 0 になる注文を集めた集合が核です。',
          ),
          formula: '4(-3)+6(2)=0',
        },
        {
          heading: t('Why these counts?', 'Pourquoi ces nombres ?', 'なぜこの個数？'),
          body: t(
            'Divide the balance equation by two. Three times the large count must be even, so that count is even. Write it as twice k. The small count must then be minus three times k.',
            'Divisons le bilan nul par deux. Trois fois le nombre de grandes caisses est pair, ce nombre est donc pair. Écrivons-le deux fois k. Le nombre de petites vaut alors moins trois fois k.',
            'つり合いの式を 2 で割ります。大箱の個数の 3 倍が偶数なので、大箱は偶数個です。これを 2k と書くと小箱は −3k 個になります。',
          ),
          formula: '2a+3b=0\\implies (a,b)=k(-3,2)',
        },
        {
          heading: t('Move without changing the total', 'Bouger à solde constant', '合計を保って動く'),
          body: t(
            'Start at the two-bottle solution (−1, 1). Add any multiple of the kernel step. Each point on this dotted path gives the same total. The difference of any two solutions belongs to the kernel, so this finds them all.',
            'Partons de (−1, 1), qui donne deux bouteilles. Ajoutons un multiple du pas du noyau. Chaque point donne le même total. La différence de deux solutions appartient au noyau, ce qui les décrit toutes.',
            '2 本増える解 (−1, 1) から核の一歩を何倍か足しても合計は変わりません。どの二解の差も核に入るので、この点列で全解が得られます。',
          ),
          formula: '(a,b)=(-1,1)+k(-3,2)',
        },
      ],
    },
    {
      id: 'two',
      title: t('Keep two ledgers', 'Tenir deux registres', '二つの合計を記録する'),
      references: ['ImageBasis', 'IntegerKernel', 'IntegerLinearSolve'],
      expression:
        '{ImageBasis[{{2,4,1},{0,2,1}}],IntegerKernel[{{2,4,1},{0,2,1}}],IntegerLinearSolve[{{2,4,1},{0,2,1}},{7,3}]}',
      steps: [
        {
          heading: t('Three mixed crates', 'Trois caisses assorties', '3 種類の詰め合わせ'),
          body: t(
            'Track gold and blue bottles separately. Crate A carries (2,0), B carries (4,2), C carries (1,1). Each column of our matrix describes a crate. A plus two C crates gives exactly the contents of B.',
            'Comptons séparément les bouteilles dorées et bleues. Les caisses A, B et C contiennent (2,0), (4,2) et (1,1). Chaque colonne de la matrice décrit une caisse. A plus deux C équivalent à B.',
            '金色と青色を別々に数えます。箱 A、B、C の中身は順に (2,0)、(4,2)、(1,1) で、行列の各列が一箱を表します。A 一つと C 二つで B と同じです。',
          ),
          formula: 'A-B+2C=(0,0)',
        },
        {
          heading: t('Which pairs can appear?', 'Quels couples sont possibles ?', '可能な組は？'),
          body: t(
            'Each crate changes the two totals by amounts of matching parity. We can produce (1,1) with C and (0,2) with two C minus A. Those two moves produce every pair that is both even or both odd.',
            'Les deux quantités d’une caisse ont la même parité. C donne (1,1) et deux C moins A donnent (0,2). Ces deux pas engendrent tous les couples de deux nombres pairs ou de deux nombres impairs.',
            '各箱の二つの本数は偶奇が一致します。C で (1,1)、C 二つから A を引くと (0,2)。この二つで両方偶数か両方奇数のすべての組が作れます。',
          ),
          formula: '(u,v)=u(1,1)+\\frac{v-u}{2}(0,2)',
        },
        {
          heading: t('Turn returns into a delivery', 'Éviter les retours', '返品なしに変える'),
          body: t(
            'For a target of (7,3), the solver returns four A, minus two B and seven C. Subtract the invisible trade twice. The new order uses just two A and three C, all delivered with no returns.',
            'Pour (7,3), le solveur donne quatre A, moins deux B et sept C. Retranchons deux fois l’échange invisible. On obtient deux A et trois C, sans aucun retour.',
            '目標 (7,3) に対して計算結果は A が 4、B が −2、C が 7 です。核の交換を 2 回引くと A 二つと C 三つだけになり、返品が要りません。',
          ),
          formula: '(4,-2,7)-2(1,-1,2)=(2,0,3)',
        },
      ],
    },
  ],
} satisfies Course
