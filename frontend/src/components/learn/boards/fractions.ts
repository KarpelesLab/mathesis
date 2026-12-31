import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'fractions',
  title: t('Fractions & infinity', 'Fractions et infini', '分数と無限'),
  subtitle: t(
    'Cut a ribbon into equal pieces. Can infinitely many pieces fit back inside it?',
    'Découpez un ruban en parts égales. Peut-il contenir une infinité de morceaux ?',
    'リボンを等分します。無限に多くの切れ端が中に収まるでしょうか。',
  ),
  lessons: [
    {
      id: 'sharing',
      title: t('How big is a half?', 'Combien vaut une moitié ?', '半分の大きさは？'),
      references: ['Numerator', 'Denominator'],
      expression: '{1/2,2/4,3/4}',
      steps: [
        {
          heading: t('Choose a whole', 'Choisir une unité', '全体を決める'),
          body: t(
            'Stretch a ribbon between two pins. Call that length one. The left pin marks the start, zero. Every measurement we make will refer to this same ribbon.',
            'Tendez un ruban entre deux épingles. Sa longueur vaut un. L’épingle de gauche marque le départ, zéro. Ce même ruban servira à toutes nos mesures.',
            'ピンの間にリボンを張り、この長さを 1 とします。左端が出発点の 0。これからすべてをこのリボンで測ります。',
          ),
        },
        {
          heading: t('Fold end to end', 'Joindre les deux bouts', '端と端を合わせる'),
          body: t(
            'Bring the right end over to the left. The two layers match, so the crease divides the length equally. One of those two pieces is one half.',
            'Rabattez le bout droit sur le gauche. Les deux couches coïncident. Le pli coupe donc le ruban en deux parts égales. Une part vaut un demi.',
            '右端を左端に重ねます。ぴったり重なるので、折り目は長さを等しく二つに分けます。その一つが半分です。',
          ),
          formula: '\\frac{1}{2}+\\frac{1}{2}=1',
        },
        {
          heading: t('A new name for the same length', 'Deux noms, une longueur', '同じ長さに別の名前'),
          body: t(
            'Unfold it. Divide each half in two again. The gold length still ends at the first crease. The bottom number counts equal pieces in the whole. The top counts how many we took. Those two counts have names. The bottom number is the denominator and the top is the numerator.',
            'Dépliez et partagez chaque moitié en deux. La longueur dorée s’arrête toujours au premier pli. Le nombre du bas compte les parts égales du ruban, celui du haut les parts prises. Ces deux nombres ont un nom. Celui du bas est le dénominateur et celui du haut le numérateur.',
            '開いてそれぞれの半分をさらに二等分します。金色の部分は元の折り目まで。分母は全体を何等分したか、分子はそのうち何個取ったかを示します。この二つの数には名前があります。下の数が分母、上の数が分子です。',
          ),
          formula: '\\frac12=\\frac24',
        },
      ],
    },
    {
      id: 'addition',
      title: t('Why find a common denominator?', 'Pourquoi un dénominateur commun ?', 'なぜ通分するの？'),
      references: ['LCM', 'GCD'],
      expression: '{LCM[2,3],1/2+1/3}',
      steps: [
        {
          heading: t('Two different cuts', 'Deux découpages', '切り方が二通り'),
          body: t(
            'Take half a ribbon and a third of an identical ribbon. Put them on the same scale. Counting two pieces misses something important. One is longer than the other.',
            'Prenez la moitié d’un ruban et le tiers d’un ruban identique. Alignez-les. Compter deux morceaux ne dit pas tout. L’un est plus long que l’autre.',
            '同じ長さのリボンを二つ用意し、一方の半分と他方の 3 分の 1 を取ります。二切れと数えただけでは、長さが違うことが分かりません。',
          ),
        },
        {
          heading: t('Make the marks agree', 'Faire coïncider les repères', '目盛りをそろえる'),
          body: t(
            'We renamed a half as two quarters. Can we rename both lengths using the same size piece? Try six equal steps. Three steps land at the halfway mark. Two land at a third. Six is the smallest positive whole number divisible by both two and three.',
            'On a déjà écrit un demi comme deux quarts. Peut-on exprimer les deux longueurs avec des morceaux de même taille ? Essayez six pas égaux. Trois pas mènent à la moitié, deux au tiers. Six est le plus petit entier positif divisible à la fois par deux et par trois.',
            '半分を 4 分の 2 と書き換えました。今度は両方の長さを同じ大きさのひと切れで表せるでしょうか。6 等分すると、3 目盛りで半分、2 目盛りで 3 分の 1 に届きます。6 は 2 と 3 の両方で割り切れる最小の正の整数です。',
          ),
          formula: '\\tfrac12=\\tfrac36,\\qquad\\tfrac13=\\tfrac26',
        },
        {
          heading: t('Join the lengths', 'Mettre bout à bout', 'つなげて測る'),
          body: t(
            'Slide the shorter piece to the end of the longer one. Now we can count five identical steps. One sixth is still missing from the whole.',
            'Glissez le morceau court au bout du long. Nous pouvons compter cinq pas identiques. Il manque encore un sixième du ruban.',
            '短い方を長い方の端につなげます。同じ大きさの目盛りで 5 個分。全体まであと 6 分の 1 です。',
          ),
          formula: '\\tfrac36+\\tfrac26=\\tfrac56',
        },
      ],
    },
    {
      id: 'series',
      title: t('Can an infinite sum fit?', 'Une somme infinie tient-elle ici ?', '無限に足しても収まる？'),
      references: ['Power', 'N'],
      expression: 'N[1-1/2^40,20]',
      steps: [
        {
          heading: t('Keep half of what remains', 'Garder la moitié du reste', '残りの半分を取る'),
          body: t(
            'Return to the first half. This time take half of the gap, then half of the new gap. Each piece leaves room for the next one.',
            'Revenons à la première moitié. Prenez la moitié du vide puis la moitié du nouveau vide. Chaque morceau laisse de la place au suivant.',
            '最初の半分に戻ります。空いている部分の半分を取り、残りのまた半分を取ります。いつも次の一切れを置く場所が残ります。',
          ),
          formula: '\\tfrac12+\\tfrac14+\\tfrac18=\\tfrac78',
        },
        {
          heading: t('Measure the gap instead', 'Mesurer le vide', '隙間を測る'),
          body: t(
            'After three cuts the gap is an eighth. After six it is one sixty-fourth. Each time we halve the gap we multiply its length by ½. After n cuts we have multiplied n times. Call the length we have taken Sₙ. It is the whole ribbon minus that gap.',
            'Après trois coupes, le vide vaut un huitième. Après six, un soixante-quatrième. Chaque coupe multiplie le vide par ½. Au bout de n coupes, on l’a fait n fois. On appelle Sₙ la longueur déjà prise. C’est le ruban entier moins ce qui reste.',
            '3 回切ると隙間は 8 分の 1、6 回なら 64 分の 1。半分にするたびに長さを ½ 倍します。n 回切れば n 回掛けたことになります。切り取った長さの合計を Sₙ と書きます。リボン全体の長さ 1 から残りを引いた長さです。',
          ),
          formula: 'S_n=1-\\left(\\tfrac12\\right)^n',
        },
        {
          heading: t('What equals one?', 'Qu’est-ce qui vaut un ?', '何が 1 になるのか'),
          body: t(
            'No finite cut closes the gap. But choose any positive margin, however tiny. Enough halvings put the gap below it forever. That is what it means for the sums to approach one. Their limit is the value of this infinite series.',
            'Aucune coupe ne ferme le vide. Mais fixez une marge positive aussi petite que vous voulez. Après assez de coupes, le vide reste sous cette marge. Les sommes tendent donc vers un. Cette limite donne la valeur de la série.',
            '何回切っても隙間は消えません。でもどんなに小さな正の幅を決めても、何度か半分にすれば以後ずっとその幅を下回ります。和が 1 に近づくとはこのことです。この極限が無限級数の値です。',
          ),
          note: t(
            'Read Σ as “add”. Start at k = 1. Each term 2⁻ᵏ means 1 divided by 2 exactly k times. The ∞ says to keep going.',
            'Le signe Σ demande d’additionner à partir de k = 1. Pour obtenir le terme 2⁻ᵏ, on part de 1 et on divise k fois par 2. Le symbole ∞ indique qu’on continue indéfiniment.',
            'Σ は「足し合わせる」という合図です。k = 1 から始め、各項 2⁻ᵏ は 1 を 2 で k 回割った数です。∞ はどこまでも続けるという意味です。',
          ),
          formula: '\\sum_{k=1}^{\\infty}2^{-k}=1',
        },
      ],
    },
  ],
} satisfies Course
