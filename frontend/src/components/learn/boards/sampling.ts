import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'sampling',
  title: t('What makes a draw fair?', 'Qu’est-ce qu’un tirage équitable ?', '公平なくじ引きとは？'),
  subtitle: t(
    'Spin a wheel, expose a hidden bias in eight tickets and replay exactly the same experiment.',
    'Faites tourner une roue, décelez un biais parmi huit tickets et rejouez exactement la même expérience.',
    'ルーレットを回し、8 枚のくじに潜む偏りを見つけて、同じ実験を再現します。',
  ),
  lessons: [
    {
      id: 'choices',
      title: t('A wheel with three colours', 'Une roue à trois couleurs', '3 色のルーレット'),
      references: ['RandomChoice', 'RandomInteger'],
      expression: '{RandomInteger[{0,2},8],RandomChoice[{0,1,2},8],RandomChoice[{0,1,2,2},8]}',
      steps: [
        {
          heading: t('Equal slices', 'Des parts égales', '同じ大きさの扇形'),
          body: t(
            'Imagine a pointer equally likely to stop at any angle. Each coloured slice occupies a third of the wheel. Label them 0, 1 and 2. A uniform integer draw from zero through two makes the same choice. Both ends of this range count.',
            'Imaginons une aiguille dont l’angle d’arrêt est uniforme. Chaque couleur occupe un tiers de la roue. Numérotons les secteurs 0, 1 et 2. Tirer un entier uniforme de zéro à deux revient au même. Les deux bornes sont incluses.',
            'どの角度にも同じ確率密度で止まる針を考えます。色ごとに円の 3 分の 1 を占め、0、1、2 と番号を付けます。0 から 2 まで両端を含む整数を一様に選ぶのと同じです。',
          ),
          formula: 'P(0)=P(1)=P(2)=\\frac13',
          animated: true,
        },
        {
          heading: t('Spin twice', 'Faire deux tours', '2 回まわす'),
          body: t(
            'An independent second spin still has all three options. The nine little squares show the ordered pairs. The diagonal contains the three repeats. Drawing from a list with replacement works the same way because every item is available again.',
            'Au deuxième tour indépendant, les trois possibilités restent ouvertes. Les neuf cases montrent les couples ordonnés. La diagonale contient les trois répétitions. Tirer dans une liste avec remise revient au même puisque chaque élément reste disponible.',
            '独立にもう一度回すと、また 3 通りです。9 マスは順番を区別した組み合わせ。対角線上の 3 マスは同じ数が続く場合です。くじを引いて元に戻す復元抽出でも、毎回すべての選択肢が残ります。',
          ),
          formula: 'P(X_1=X_2)=\\frac39=\\frac13',
        },
        {
          heading: t('Give one colour two tickets', 'Deux tickets de même couleur', '同じ色のくじを 2 枚にする'),
          body: t(
            'Now cut the wheel into four equal slices and label two of them 2. Every slice is equally likely. The value 2 wins half the time in the long run. RandomChoice gives each position in the list an equal chance, so a repeated value gains weight.',
            'Découpons quatre secteurs égaux et inscrivons 2 sur deux d’entre eux. Chaque secteur a la même chance. À long terme, la valeur 2 sort une fois sur deux. RandomChoice donne la même chance à chaque position, donc une valeur répétée gagne en poids.',
            '4 等分して、そのうち二つに 2 と書きます。どの区画も同じ確率ですが、長く続けると 2 は約半分出ます。RandomChoice はリストの各位置を等確率で選ぶので、同じ値を重ねるとその値の重みが増します。',
          ),
          formula: 'P(2)=\\frac24=\\frac12',
        },
      ],
    },
    {
      id: 'bias',
      title: t('Eight tickets, three outcomes', 'Huit tickets pour trois résultats', '8 枚から 3 通りへ'),
      references: ['RandomBits', 'Mod', 'RandomInteger'],
      expression:
        '{{Mod[0,3],Mod[1,3],Mod[2,3],Mod[3,3],Mod[4,3],Mod[5,3],Mod[6,3],Mod[7,3]},RandomBits[3],RandomInteger[{0,2},8]}',
      steps: [
        {
          heading: t('Make tickets with three flips', 'Trois lancers par ticket', '3 回のコイン投げで作るくじ'),
          body: t(
            'Can three fair coin flips reproduce the three equal slices of a wheel? Write 0 or 1 for each face. Three independent flips give eight equally likely tickets. Read their digits as groups of four, two and one to get numbers from zero through seven.',
            'Trois lancers équilibrés peuvent-ils reproduire les trois parts égales de la roue ? Notons les faces 0 et 1. Trois lancers indépendants donnent huit billets équiprobables. Les chiffres comptent des groupes de quatre, deux et un, pour numéroter les billets de zéro à sept.',
            '公平なコインを 3 回投げて、3 等分のルーレットを再現できるでしょうか。表裏を 0 と 1 で書くと独立な 3 回で等確率の 8 通り。左から 4、2、1 の位として読むと 0 から 7 の番号になります。',
          ),
          note: t(
            'For example 101 means one four, no twos and one unit. Its ticket number is 5. RandomBits[3] produces one such ticket.',
            'Par exemple 101 donne un groupe de quatre, aucun de deux et une unité. Le numéro vaut 5. RandomBits[3] fournit un de ces billets.',
            '例えば 101 は 4 が一つ、2 がゼロ、1 が一つで番号 5 です。RandomBits[3] でこのような番号を一つ作れます。',
          ),
          formula: '2\\cdot2\\cdot2=8',
        },
        {
          heading: t('Try dividing by three', 'Essayer la division par trois', '3 で割った余りを使う'),
          body: t(
            'Sort by the remainder after division by three. Tickets 0, 3 and 6 go to zero. Three also go to one, but just two go to two. Eight cannot split evenly into three groups. This bias is built into the rule and survives a million draws.',
            'Trions par reste de la division par trois. Les tickets 0, 3 et 6 donnent zéro. Trois autres donnent un, mais seulement deux donnent deux. Huit ne se partage pas en trois groupes égaux. Même un million de tirages ne corrige pas le biais de cette règle.',
            '3 で割った余りで分けます。0、3、6 は余り 0。余り 1 も 3 枚ですが、余り 2 は 2 枚だけ。8 は三等分できません。この規則の偏りは 100 万回引いても消えません。',
          ),
          formula: '\\left(\\frac38,\\frac38,\\frac28\\right)',
        },
        {
          heading: t('Set the last two aside', 'Écarter les deux derniers', '最後の 2 枚ならやり直す'),
          body: t(
            'If six or seven appears, flip three times again. Keep trying until the ticket is below six. Among the six accepted tickets, each remainder occurs twice. Rejection sampling trades an occasional retry for equal probabilities.',
            'Si le ticket vaut six ou sept, relançons les trois pièces. Recommençons jusqu’à obtenir moins de six. Chaque reste apparaît deux fois sur les six tickets acceptés. Cette méthode de rejet assure les mêmes probabilités au prix de quelques nouveaux tirages.',
            '6 か 7 が出たらコインを 3 回投げ直し、6 未満が出るまで繰り返します。採用する 6 枚のうち各余りは 2 枚ずつです。時々やり直して確率をそろえる方法が棄却法です。',
          ),
          note: t(
            'The first accepted ticket could arrive on any try. At every retry the six accepted numbers still have equal chances. Three quarters of attempts succeed immediately.',
            'Le premier billet accepté peut arriver à n’importe quel essai. À chaque reprise les six numéros acceptés restent équiprobables. Trois quarts des essais aboutissent immédiatement.',
            '何回目に初めて採用されても、採用できる 6 個の番号の確率は同じです。1 回の試行で採用できる確率は ¾ です。',
          ),
          formula: 'P(r\\mid X<6)=\\frac26=\\frac13',
        },
      ],
    },
    {
      id: 'replay',
      title: t('Replay an experiment', 'Rejouer une expérience', '実験を再現する'),
      references: ['SeededInteger', 'SeededBits'],
      expression: '{SeededInteger[42,3,12],SeededInteger[43,3,12],SeededInteger[42,3,24]}',
      steps: [
        {
          heading: t('Save the starting point', 'Garder le point de départ', '出発点を記録する'),
          body: t(
            'Even a fair three-way draw can give uneven counts in a short run. To inspect the same run twice, restart a pseudorandom generator with the same starting value, the seed. SeededInteger[42,3,12] uses seed 42 for twelve draws of 0, 1 or 2. Its upper bound 3 is excluded.',
            'Même un tirage équilibré à trois issues peut donner des effectifs inégaux sur une courte série. Pour revoir la série, relançons un générateur pseudo-aléatoire avec la même valeur initiale, la graine. SeededInteger[42,3,12] utilise la graine 42 pour douze tirages de 0, 1 ou 2. La borne 3 est exclue.',
            '公平な 3 択でも少数の試行では回数に偏りが出ます。同じ列を調べ直すには疑似乱数生成器を同じ初期値、つまり種で再開します。SeededInteger[42,3,12] は種 42 で 0、1、2 のどれかを 12 回選びます。上限の 3 は含めません。',
          ),
          animated: true,
        },
        {
          heading: t('Change just the seed', 'Changer seulement la graine', 'シードだけを変える'),
          body: t(
            'The first run gives eight twos in twelve draws. Seed 43 gives five. A lopsided sample can come from a uniform rule. Record the seed, method, bounds and draw count so someone else can inspect the same run.',
            'La première série donne huit fois le nombre deux sur douze tirages. La graine 43 le donne cinq fois. Même une règle uniforme peut produire une série déséquilibrée. Notons la graine, la méthode, les bornes et la taille pour que chacun puisse revoir la même série.',
            '最初の 12 回では 2 が 8 回、シード 43 では 5 回出ます。一様に選んでも標本は偏ることがあります。シード、方式、範囲、回数を記録すれば、他の人も同じ結果を確かめられます。',
          ),
          note: t(
            'In Rust, the optional rand adapter lets you supply a generator to puremp. To replay a draw, keep the generator type as well as the seed.',
            'En Rust, l’option rand permet de fournir un générateur à puremp. Pour reproduire un tirage, gardez le type de générateur avec la graine.',
            'Rust では rand 機能で puremp に生成器を渡せます。再現にはシードと生成器の種類を記録しましょう。',
          ),
          formula: 'N_2(42)=8,\\qquad N_2(43)=5',
        },
        {
          heading: t('Extend the run', 'Prolonger la série', '試行を増やす'),
          body: t(
            'Keep seed 42 and request twenty-four draws. The first twelve stay in place. Counts are now 7, 8 and 9. Here the proportions move closer to thirds. They can wander away again. The law of large numbers concerns the long run of independent draws, with no promise of steady improvement.',
            'Gardons 42 et demandons vingt-quatre tirages. Les douze premiers restent les mêmes. Les effectifs valent maintenant 7, 8 et 9. Les proportions se rapprochent ici des tiers, mais peuvent s’en écarter à nouveau. La loi des grands nombres concerne les tirages indépendants à long terme, sans garantir un progrès régulier.',
            'シード 42 で 24 回に増やすと最初の 12 個は変わらず、個数は 7、8、9 になります。今回は割合が 3 分の 1 に近づきましたが、また離れることもあります。大数の法則は独立な試行の長期的な性質で、毎回改善する保証はありません。',
          ),
          formula: '\\left(\\frac7{24},\\frac8{24},\\frac9{24}\\right)',
        },
      ],
    },
  ],
} satisfies Course
