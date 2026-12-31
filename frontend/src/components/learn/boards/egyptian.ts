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
            'Half a loaf and a third made 5/6. How do we find the first piece for 4/13? A unit fraction 1/n fits if 4n is at least 13. The smallest possible n gives the biggest piece. Round 13/4 up to 4, an operation called Ceiling. A quarter fits, a third would be too large.',
            'Une moitié et un tiers donnaient 5/6. Quelle première part choisir pour 4/13 ? Une part de 1/n convient si 4n vaut au moins 13. Le plus petit n donne la plus grande part. Arrondissons 13/4 à l’entier supérieur avec Ceiling. On obtient 4. Un quart convient, un tiers dépasserait la commande.',
            '半分と 1/3 で 5/6 になりました。4/13 なら最初の一切れをどう決めましょう。1/n が収まる条件は 4n が 13 以上になること。n が小さいほど一切れは大きくなります。Ceiling で 13/4 を整数に切り上げると 4。1/4 は入り、1/3 では大きすぎます。',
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
            'Taking the biggest piece at every cut filled 4/13 of a loaf but left a tiny 1/468 piece. Can we avoid it? Keep the first quarter. Of the remaining three marks out of 52, take two together and then one. The Short method finds this cut. It still needs three pieces in all.',
            'Prendre la plus grande part à chaque coupe a donné 4/13 du pain, avec une miette de 1/468. Peut-on l’éviter ? Gardons le premier quart. Sur les trois graduations restantes sur 52, prenons-en deux ensemble puis une seule. La méthode Short trouve cette découpe. Il y a encore trois parts au total.',
            '毎回最大の一切れを取ると 4/13 になりますが、最後は 1/468 という小さなかけらでした。これを避けられるでしょうか。最初の 1/4 はそのままにします。残りの 3/52 を 2 目盛りと 1 目盛りに分けるのが Short の見つける切り方です。合計はまだ 3 切れです。',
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
            'Subtract 1/4, 1/5 and 1/6 from 4/13 in turn. Even after cancelling common factors, each remainder has a numerator greater than one. None can be the second unit fraction. The target itself needs more than one piece, so three really is the minimum. Shortest searches for the fewest terms within the supplied limit.',
            'Soustrayons tour à tour 1/4, 1/5 et 1/6 de 4/13. Même réduits, les restes ont tous un numérateur supérieur à un. Aucun ne peut être la seconde fraction unitaire. Comme 4/13 demande déjà plus d’une part, trois est bien le minimum. Shortest cherche le moins de termes possible dans la limite indiquée.',
            '4/13 から 1/4、1/5、1/6 をそれぞれ引きます。残りは約分しても分子が 1 より大きく、どれも一つの単位分数にはなりません。4/13 自体も単位分数ではないので、本当に 3 切れが最少です。Shortest は指定した範囲で最少の項数を探します。',
          ),
          formula: '\\frac3{52},\\qquad\\frac7{65},\\qquad\\frac{11}{78}',
        },
      ],
    },
  ],
} satisfies Course
