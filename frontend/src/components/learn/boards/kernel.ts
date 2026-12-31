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
          note: t(
            'The letter ℤ stands for all integers, including negative ones and zero. Read 2ℤ as “twice any integer”. This includes a net loss, a gain or no change at all.',
            'La lettre ℤ désigne les entiers, y compris les négatifs et zéro. On lit 2ℤ comme l’ensemble des doubles de ces entiers. Cela inclut une perte, un gain ou un bilan nul.',
            'ℤ は負の数や 0 も含む整数全体です。2ℤ は各整数を 2 倍した数の集まりです。減った場合も増えた場合も、変化がない場合も含みます。',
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
            'Every even change in bottle count is possible with crates of four and six. Can two different orders look identical in the ledger? Return three crates of four and receive two of six. Twelve bottles go each way. All trades that change the total by zero form the kernel.',
            'Avec les caisses de quatre et de six, toute variation paire est possible. Deux commandes distinctes peuvent-elles donner la même écriture ? Rendons trois caisses de quatre et recevons deux de six. Douze bouteilles circulent dans chaque sens. Tous les échanges de bilan nul forment le noyau.',
            '4 本箱と 6 本箱なら増減が偶数になる注文はすべて作れます。違う注文が帳簿上で同じに見えることはあるでしょうか。4 本箱を 3 箱返し、6 本箱を 2 箱受け取ると、出入りはどちらも 12 本。合計を変えない交換全体を核と呼びます。',
          ),
          formula: '4(-3)+6(2)=0',
        },
        {
          heading: t('Why these counts?', 'Pourquoi ces nombres ?', 'なぜこの個数？'),
          body: t(
            'Let a count four-bottle crates and b count six-bottle crates, with returns negative. Divide 4a + 6b = 0 by two. The term 3b must cancel the even number 2a. Since three is odd, b must be even. Write b = 2k and solve for a. Every invisible trade repeats the same exchange, possibly in reverse.',
            'Notons a le nombre de caisses de quatre et b celui des caisses de six, avec des retours négatifs. Divisons 4a + 6b = 0 par deux. Le terme 3b doit annuler le nombre pair 2a. Comme trois est impair, b est pair. Posons b = 2k et calculons a. Tout échange invisible répète le même geste, éventuellement à l’envers.',
            '4 本箱を a 箱、6 本箱を b 箱とし、返品は負で数えます。4a + 6b = 0 を 2 で割ると、3b は偶数の 2a を打ち消します。3 は奇数なので b は偶数です。b = 2k と置いて a を求めます。見えない交換はどれも、同じ交換を順方向か逆方向に繰り返したものです。',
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
            'A trade that preserves the total could still swap one colour for another. Keep separate counts for gold and blue bottles. Read each crate as a column, gold first. A has (2,0), B has (4,2), C has (1,1). Replacing one B with one A and two C leaves both counts unchanged.',
            'Un échange qui préserve le total peut encore remplacer une couleur par une autre. Tenons deux comptes, or et bleu. Lisons chaque caisse en colonne, l’or en premier. A contient (2,0), B (4,2) et C (1,1). Remplaçons une B par une A et deux C. Les deux comptes restent inchangés.',
            '合計が同じでも色が入れ替わるかもしれません。金と青を別々に記録します。箱ごとに金を先にして 1 列に書くと、A は (2,0)、B は (4,2)、C は (1,1) です。B を 1 箱返して A を 1 箱、C を 2 箱受け取ると、両方の本数が変わりません。',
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
          note: t(
            'Matching parity means both counts are even or both are odd. Either way v − u is even, so the number of two-bottle steps is a whole number.',
            'Même parité veut dire deux nombres pairs ou deux nombres impairs. Dans les deux cas v − u est pair. Le nombre de pas de deux bouteilles est donc entier.',
            '偶奇が一致するとは両方とも偶数か、両方とも奇数という意味です。どちらでも v − u は偶数なので、2 本ずつ動かす回数は整数になります。',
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
