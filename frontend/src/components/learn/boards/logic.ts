import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'logic',
  title: t('Sets and logic', 'Ensembles et logique', '集合と論理'),
  subtitle: t(
    'Sort twelve numbers, test an if–then rule and find the difference between “everyone” and “someone”.',
    'Triez douze nombres, examinez une implication et distinguez « pour tous » de « il existe ».',
    '12 個の数を分類し、「ならば」の意味と「すべて」「ある」の違いを探ります。',
  ),
  lessons: [
    {
      id: 'sets',
      title: t('Two rules, four regions', 'Deux règles, quatre régions', '二つの条件、四つの領域'),
      references: ['TautologyQ'],
      expression: 'TautologyQ[Implies[p && q, p || q]]',
      steps: [
        {
          heading: t('Start with a collection', 'Une première collection', 'まず集める'),
          body: t(
            'Lay out the counting numbers from one to twelve. A collection of distinct objects is a set. We will choose smaller sets from these twelve, so we call the whole collection our universe, U.',
            'Posons les entiers de un à douze. Une collection d’objets distincts forme un ensemble. Comme nous choisirons nos nombres parmi ces douze, la collection complète est notre univers U.',
            '1 から 12 までの整数を並べます。異なるものを集めたひとまとまりを集合といいます。今回はこの 12 個から数を選ぶので、全部を集めたものが全体集合 U です。',
          ),
          formula: 'U=\\{1,2,\\ldots,12\\}',
        },
        {
          heading: t('Sort by two rules', 'Classer selon deux critères', '二つの条件で分ける'),
          body: t(
            'Put the six even numbers inside circle A. Circle B holds the four multiples of three. The circles overlap because a number can obey both rules. Leave numbers that obey neither rule outside both circles.',
            'Plaçons les six nombres pairs dans le cercle A et les quatre multiples de trois dans B. Les cercles se recoupent car un nombre peut satisfaire les deux règles. Les nombres qui ne vérifient aucune règle restent à l’extérieur.',
            '偶数六つを円 A に、3 の倍数四つを円 B に入れます。両方の条件に合う数もあるので、円は重なります。どちらの条件にも合わない数は両方の円の外です。',
          ),
        },
        {
          heading: t('Both at once', 'Les deux à la fois', 'どちらにも入る数'),
          body: t(
            'Keep just the overlap. Six and twelve are both even and divisible by three. The set of members shared by A and B is their intersection. Read the symbol ∩ as “and”.',
            'Gardons la zone commune. Six et douze sont à la fois pairs et divisibles par trois. Les éléments communs à A et B forment leur intersection. Le symbole ∩ correspond à « et ».',
            '重なりだけに注目します。6 と 12 は偶数で、しかも 3 で割り切れます。A と B の両方に入るものが共通部分です。記号 ∩ は「かつ」に対応します。',
          ),
          formula: 'A\\cap B=\\{6,12\\}',
        },
        {
          heading: t('Either, including both', 'L’un, l’autre ou les deux', '少なくとも一方に入る数'),
          body: t(
            'Now light up the whole of either circle. This is their union. The word “or” includes numbers in both. Adding six and four would count the two shared numbers twice, so subtract those two copies. We write this combined set as A ∪ B.',
            'Éclairons les deux disques entiers. C’est leur union. Le « ou » inclut les nombres communs. Additionner six et quatre compterait deux fois les deux nombres communs. Retirons donc ces deux doubles. On note cette réunion A ∪ B.',
            'どちらかの円に入る数をすべて光らせます。これが和集合です。「または」には両方に入る数も含みます。6 個と 4 個を足すと共通の 2 個を二度数えるので、重複を引きます。この和集合を A ∪ B と書きます。',
          ),
          formula: '6+4-2=8',
        },
        {
          heading: t('Reverse the selection', 'Inverser le choix', '選ばなかった数に切り替える'),
          body: t(
            'The complement consists of everything in the universe left outside a selection. The complement of our union contains four numbers. Each is odd and also fails the divisibility test for three. Tap any region to include or exclude it.',
            'Le complémentaire contient les éléments de l’univers laissés de côté. Celui de notre union contient quatre nombres. Chacun est impair et aucun n’est divisible par trois. Touchez une région pour l’ajouter ou la retirer.',
            '全体集合の中で選ばれなかったものが補集合です。先ほどの和集合の補集合には四つの数があります。どれも奇数で、3 でも割り切れません。領域をタップして選択を切り替えられます。',
          ),
          formula: '(A\\cup B)^c=A^c\\cap B^c',
          note: t(
            'The small c means “everything else in U”. The notebook checks that every member of the intersection also belongs to the union.',
            'Le petit c signifie « tout le reste dans U ». Le carnet vérifie que tout élément de l’intersection appartient aussi à l’union.',
            '右上の c は「U の中の残り」を表します。ノートでは共通部分の要素が必ず和集合にも入ることを確かめます。',
          ),
        },
      ],
    },
    {
      id: 'implication',
      title: t('What does “if” promise?', 'Que promet un « si » ?', '「ならば」が約束すること'),
      references: ['TautologyQ', 'SatisfiableQ'],
      expression: 'TautologyQ[Implies[Implies[p,q],Implies[Not[q],Not[p]]]]',
      steps: [
        {
          heading: t('A circle inside a circle', 'Un cercle dans un autre', '円の中の円'),
          body: t(
            'Our two circles overlapped. What would it mean for one to fit entirely inside the other? Let P stand for “the number is a multiple of four” and Q for “the number is even”. Every member of P is inside Q. In words, if P holds, then Q holds. The arrow ⇒ expresses this implication.',
            'Nos deux cercles se recoupaient. Que signifierait un cercle tout entier à l’intérieur de l’autre ? P signifie « le nombre est multiple de quatre » et Q « le nombre est pair ». Tout élément de P est dans Q. Autrement dit, si P est vraie, alors Q est vraie. La flèche ⇒ exprime cette implication.',
            '二つの円が重なっていました。片方がもう一方にすっぽり入ったら、何を意味するでしょうか。P を「4 の倍数である」、Q を「偶数である」とします。P に入る数はすべて Q にも入ります。これを「P ならば Q」と読み、記号 ⇒ で表します。',
          ),
          formula: 'P\\Rightarrow Q',
        },
        {
          animated: true,
          heading: t('Why the rule always works', 'Pourquoi la règle est générale', 'いつでも成り立つ理由'),
          body: t(
            'A diagram checks twelve examples. To cover every positive integer, write any multiple of four as 4k, with k a whole number. Regroup each block of four into two pairs. Nothing is left over, so the total is even. That is a proof.',
            'Le dessin vérifie douze exemples. Pour traiter tous les entiers positifs, écrivons un multiple de quatre sous la forme 4k avec k entier. Chaque groupe de quatre donne deux paires, sans reste. Le total est donc pair. Voilà une preuve.',
            '図で確かめたのは 12 個だけです。すべての正の整数について示すため、整数 k を使って 4 の倍数を 4k と書きます。4 個のまとまりを二組のペアにすれば余りません。だから全体は偶数です。これが証明です。',
          ),
          formula: '4k=2\\times(2k)',
        },
        {
          heading: t('Try the arrow backwards', 'Retourner la flèche', '矢印を逆にする'),
          body: t(
            'Does being even guarantee a multiple of four? Six belongs to Q but falls outside P. That single counterexample is enough to disprove the reversed statement, called the converse.',
            'Un nombre pair est-il forcément multiple de quatre ? Six appartient à Q mais pas à P. Ce seul contre-exemple suffit pour réfuter la proposition obtenue en retournant la flèche, appelée réciproque.',
            '偶数なら必ず 4 の倍数でしょうか。6 は Q に入りますが P の外です。この一つの反例だけで、矢印を逆にした命題が成り立たないと分かります。',
          ),
          formula: 'Q\\not\\Rightarrow P',
        },
        {
          heading: t('Reverse and negate both', 'Inverser et nier les deux côtés', '逆にして両方を否定する'),
          body: t(
            'Start outside Q. It is impossible to be inside P, since P lies entirely in Q. So if a number is not even, it cannot be a multiple of four. This is the contrapositive. It always has the same truth value as the original implication.',
            'Partons de l’extérieur de Q. Impossible d’être dans P puisque P est contenu dans Q. Si le nombre n’est pas pair, il n’est donc pas multiple de quatre. Cette contraposée a toujours la même valeur de vérité que l’implication de départ.',
            'Q の外から出発します。P は Q の中にすっぽり入っているので、P の中にはいられません。偶数でなければ 4 の倍数ではない、ということです。この対偶は元の命題と必ず真偽が一致します。',
          ),
          formula: '\\neg Q\\Rightarrow\\neg P',
          note: t(
            'The symbol ¬ means “not”.',
            'Le symbole ¬ exprime la négation.',
            '記号 ¬ は「〜ではない」という意味です。',
          ),
        },
      ],
    },
    {
      id: 'quantifiers',
      title: t('A song for everyone', 'Une chanson pour tous', 'みんなの好きな曲'),
      references: ['TautologyQ'],
      expression: 'TautologyQ[Implies[(a||b)&&(c||d),(a&&c)||(b&&d)]]',
      steps: [
        {
          heading: t('Read one row at a time', 'Lire ligne par ligne', '一行ずつ読む'),
          body: t(
            'Reversing a rule changed its meaning. See what happens when we swap “everyone” and “someone”. Four friends, A to D, have marked the songs they like. Each row belongs to one person. Every row contains a check mark, so each friend likes at least one song. The song can be different for each friend.',
            'Inverser une règle en a changé le sens. Et si on échangeait « pour tout » et « il existe » ? Quatre amis, de A à D, ont coché les chansons qu’ils aiment. Chaque ligne représente un ami. Toutes les lignes ont au moins une coche. Chacun aime donc une chanson, qui peut varier d’une personne à l’autre.',
            '先ほどは条件を入れ替えると意味が変わりました。「すべて」と「ある」の順序を入れ替えたらどうでしょうか。A から D の 4 人が、好きな曲に印を付けました。各行が一人の好みを表します。どの行にも印があるので、誰もが少なくとも 1 曲は好きです。人によって別の曲でもかまいません。',
          ),
          formula: '\\forall p\\;\\exists s\\; L(p,s)',
          note: t(
            'Read ∀ as “for every”, ∃ as “there exists” and L(p, s) as “person p likes song s”.',
            'Lisez ∀ « pour tout », ∃ « il existe » et L(p, s) « la personne p aime la chanson s ».',
            '∀ は「すべての」、∃ は「ある」、L(p, s) は「人 p が曲 s を好き」を表します。',
          ),
        },
        {
          heading: t('Now read down each column', 'Lire alors par colonne', '今度は列を読む'),
          body: t(
            'Choose the song first. Is there one song that all four like? Each column has a gap, so the answer is no. Swapping the two symbols changes who must share the same choice.',
            'Choisissons d’abord la chanson. Existe-t-il une chanson que les quatre aiment ? Chaque colonne a un vide. La réponse est non. Inverser les deux symboles change la contrainte de partage du choix.',
            '先に曲を選びます。4 人全員が好きな曲はあるでしょうか。どの列にも空欄があるので、答えは「ない」です。二つの記号の順番を変えると、同じ曲を選ぶ必要が生まれます。',
          ),
          formula: '\\exists s\\;\\forall p\\; L(p,s)',
        },
        {
          heading: t('Change a preference', 'Changer une préférence', '好みを変えてみる'),
          body: t(
            'Friend D now likes the second song too. Its column is full, so both statements hold. A full column guarantees a mark in every row. A mark in every row need not fill any column. Tap a cell and watch the two statements update.',
            'D aime maintenant aussi la deuxième chanson. La colonne est pleine et les deux propositions sont vraies. Une colonne pleine assure une coche par ligne, mais une coche par ligne ne suffit pas à remplir une colonne. Touchez une case pour voir les deux réponses évoluer.',
            'D も 2 曲目を好きになりました。列が埋まり、両方の命題が真です。列が一つ埋まれば全行に印がありますが、全行に印があっても列が埋まるとは限りません。マスをタップすると二つの命題の真偽が変わります。',
          ),
          note: t(
            'Even two friends and two songs suffice for the notebook to find a counterexample.',
            'Deux amis et deux chansons suffisent au carnet pour trouver un contre-exemple.',
            'ノートでは 2 人と 2 曲だけで反例を見つけられます。',
          ),
        },
      ],
    },
  ],
} satisfies Course
