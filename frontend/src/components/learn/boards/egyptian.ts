import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'egyptian',
  title: t('One piece of each size', 'Une part de chaque taille', '大きさの違う一切れずつ'),
  subtitle: t(
    'Serve five sixths of a loaf, then see why choosing the biggest possible slice can leave a tiny crumb.',
    'Servez cinq sixièmes d’un pain et voyez pourquoi choisir la plus grosse tranche peut laisser une miette minuscule.',
    'パンを 6 分の 5 用意します。大きな一切れから選ぶと、小さなかけらが残る理由を見ます。',
  ),
  lessons: [
    {
      id: 'loaves',
      title: t('A half and a third', 'Un demi et un tiers', '半分と 3 分の 1'),
      references: ['EgyptianFraction'],
      expression: '{EgyptianFraction[5/6],EgyptianFraction[17/6]}',
      steps: [
        {
          heading: t('One equal share', 'Une seule part égale', '等分した一切れ'),
          body: t(
            'Cut a loaf into six equal slices. A single slice is one sixth. Any fraction with one on top and a positive whole number underneath is a unit fraction.',
            'Coupons le pain en six tranches égales. Une seule donne un sixième. Une fraction de numérateur un et de dénominateur entier positif est une fraction unitaire.',
            'パンを 6 等分します。一切れが 1/6 です。分子が 1、分母が正の整数の分数を単位分数と呼びます。',
          ),
          formula: '\\frac16',
        },
        {
          heading: t('Serve five slices', 'Servir cinq tranches', '五切れ分を出す'),
          body: t(
            'We need five slices’ worth. Take half a loaf in one piece. That covers three slices. Two slices remain to serve, exactly a third of the original loaf.',
            'Il faut l’équivalent de cinq tranches. Prenons un demi-pain d’un bloc, soit trois tranches. Les deux restantes font exactement le tiers du pain initial.',
            '五切れ分ほしいので、まずパンの半分をひとまとまりで取ります。これで三切れ。残りの二切れは元のパンの 3 分の 1 です。',
          ),
          formula: '\\frac56=\\frac12+\\frac13',
        },
        {
          heading: t('Keep the whole loaves', 'Garder les pains entiers', '丸ごとのパンを取り分ける'),
          body: t(
            'For seventeen sixths, serve two whole loaves before splitting the remaining five sixths. The unit fractions have different sizes. Such a sum is called an Egyptian fraction expansion.',
            'Pour dix-sept sixièmes, servons deux pains entiers avant les cinq sixièmes restants. Les fractions unitaires ont des tailles différentes. C’est une décomposition en fractions égyptiennes.',
            '17/6 なら、丸ごと 2 本を先に取り、残る 5/6 を分けます。異なる単位分数に分けるこの表し方をエジプト分数展開といいます。',
          ),
          formula: '\\frac{17}6=2+\\frac12+\\frac13',
        },
      ],
    },
    {
      id: 'greedy',
      title: t('Take the biggest piece', 'Prendre la plus grosse part', '大きいものから取る'),
      references: ['EgyptianFraction', 'Ceiling'],
      expression: '{Ceiling[13/4],Ceiling[52/3],EgyptianFraction[4/13]}',
      steps: [
        {
          heading: t('A trickier order', 'Une commande plus délicate', '少し難しい注文'),
          body: t(
            'Now serve four thirteenths. A third is too big. A quarter fits. Find its denominator by turning the target upside down and rounding up. Ceiling turns 13/4 into four.',
            'Il faut maintenant quatre treizièmes. Un tiers déborde, un quart convient. Pour trouver le dénominateur, inversons la fraction et arrondissons au supérieur. Ceiling donne quatre pour 13/4.',
            '今度は 4/13 です。1/3 は大きすぎ、1/4 なら入ります。逆数を切り上げると分母が分かります。Ceiling は 13/4 を 4 にします。',
          ),
          formula: '\\frac14<\\frac4{13}<\\frac13',
        },
        {
          heading: t('Magnify what remains', 'Agrandir le reste', '残りを拡大する'),
          body: t(
            'Put both amounts on a ruler with 52 marks per loaf. We need 16 parts and the quarter covers 13. The remainder is 3/52. Turn it over and round up to get 18.',
            'Plaçons 52 divisions sur la règle. Il faut 16 parts et le quart en couvre 13. Il reste 3/52. Inversions et arrondi au supérieur donnent 18.',
            'パン 1 本を 52 等分した目盛りで見ると、必要なのは 16 目盛り、1/4 は 13 目盛り。残りは 3/52 で、逆数を切り上げると 18 です。',
          ),
          formula: '\\left\\lceil\\frac{52}{3}\\right\\rceil=18',
        },
        {
          heading: t('The final crumb', 'La dernière miette', '最後のかけら'),
          body: t(
            'Zoom in again. At 468 divisions per loaf, the remaining piece spans 27 divisions. One eighteenth uses 26. A single division finishes the order. This rule of taking the largest piece that fits each time is called greedy.',
            'À 468 divisions par pain, le reste en couvre 27. Un dix-huitième en prend 26. Une seule division termine la commande. Choisir la plus grande part possible à chaque étape est la méthode gloutonne.',
            'さらに拡大して 468 等分で見ると、残りは 27 目盛り。1/18 は 26 目盛りで、あと一つです。毎回入る最大の一切れを取る方法が貪欲法です。',
          ),
          formula: '\\frac4{13}=\\frac14+\\frac1{18}+\\frac1{468}',
        },
      ],
    },
    {
      id: 'shortest',
      title: t('Could two pieces suffice?', 'Deux parts suffiraient-elles ?', '二切れで足りる？'),
      references: ['EgyptianFraction'],
      expression: '{EgyptianFraction[4/13,"Short"],EgyptianFraction[4/13,"Shortest",3]}',
      steps: [
        {
          heading: t('Trade the crumb', 'Échanger la miette', 'かけらを交換する'),
          body: t(
            'Return to the three leftover marks out of 52. Take two marks together, then one. The new pieces are one twenty-sixth and one fifty-second. The Short method finds this more convenient cut here.',
            'Reprenons les trois divisions restantes sur 52. Regroupons-en deux puis gardons la dernière. Cela donne 1/26 et 1/52. La méthode Short trouve ici cette découpe plus commode.',
            '52 等分の残り 3 目盛りに戻ります。二つまとめて取り、もう一つを取ると 1/26 と 1/52 です。この例では Short が切りやすい組み合わせを見つけます。',
          ),
          formula: '\\frac3{52}=\\frac1{26}+\\frac1{52}',
        },
        {
          heading: t('Limit the first cut', 'Limiter la première coupe', '最初の一切れを絞る'),
          body: t(
            'Could we do it with two different unit fractions? The larger piece would need to exceed half the target, yet fit inside the whole target. Only a quarter, a fifth or a sixth meet both conditions.',
            'Deux fractions unitaires distinctes suffiraient-elles ? La plus grande doit dépasser la moitié de la cible sans dépasser la cible. Seuls un quart, un cinquième ou un sixième conviennent.',
            '異なる単位分数二つなら、大きい方は目標の半分より大きく、全体より小さいはずです。条件に合うのは 1/4、1/5、1/6 だけです。',
          ),
          formula: '\\frac2{13}<\\frac1n<\\frac4{13}',
        },
        {
          heading: t('Rule out all three pairs', 'Éliminer les trois possibilités', '三つとも確かめる'),
          body: t(
            'Each candidate leaves a reduced fraction with numerator greater than one. None leaves a single unit fraction. Since three pieces work, three is minimal. Shortest searches for the fewest terms within the supplied limit.',
            'Chaque candidat laisse une fraction réduite de numérateur supérieur à un. Aucun reste n’est unitaire. Trois parts sont donc nécessaires et suffisantes. Shortest cherche le moins de termes dans la limite donnée.',
            'どれを引いても約分した残りの分子は 1 より大きく、単位分数一つにはなりません。三切れで作れたので最小は三切れ。Shortest は指定した上限内で最少の項数を探します。',
          ),
          formula: '\\frac3{52},\\qquad\\frac7{65},\\qquad\\frac{11}{78}',
        },
      ],
    },
  ],
} satisfies Course
