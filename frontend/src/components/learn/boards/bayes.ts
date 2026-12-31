import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'bayes',
  title: t('Bayesian inference', 'Inférence bayésienne', 'ベイズ推論'),
  subtitle: t(
    'You see a seal on a closed envelope. How much does that tell you about the prize inside?',
    'Une enveloppe fermée porte un sceau. Que révèle-t-il sur le prix à l’intérieur ?',
    '封筒の封印から、中に当たり券がある確率をどこまで絞れるでしょう。',
  ),
  lessons: [
    {
      id: 'sample',
      title: t('A hundred envelopes', 'Cent enveloppes', '100 枚の封筒'),
      references: ['Numerator', 'Denominator'],
      expression: '{20/100,80/100}',
      steps: [
        {
          heading: t('Start with all possibilities', 'Partir de toutes les possibilités', 'すべての可能性から'),
          body: t(
            'Spread out one hundred envelopes. You will pick one at random, each equally likely. For a moment look through the paper. Twenty envelopes contain a golden ticket.',
            'Étalons cent enveloppes. Vous en tirerez une au hasard, toutes avec la même chance. Regardons à travers le papier. Vingt contiennent un billet doré.',
            '封筒が 100 枚あり、どれも同じ確率で選ばれます。紙を透かしてみましょう。金の当たり券が入っているのは 20 枚です。',
          ),
          formula: 'P(G)=\\tfrac{20}{100}',
        },
        {
          heading: t('A clue on the outside', 'Un indice à l’extérieur', '外から見える印'),
          body: t(
            'Some envelopes carry a round turquoise seal. Count the seals among the twenty winners. Sixteen have one. A winner has an 80% chance of carrying a seal.',
            'Certaines enveloppes portent un sceau turquoise. Comptons les sceaux sur les vingt gagnantes. Il y en a seize. Une gagnante a 80 % de chances de porter un sceau.',
            '青緑の丸い封印がある封筒があります。当たりの 20 枚のうち、封印があるのは 16 枚。当たりなら 80% の確率で印があります。',
          ),
          note: t(
            'G means a golden ticket and S means a seal. Read the vertical bar as “given that”. For P(S given G), start with the winners and ignore the other eighty.',
            'G désigne un billet gagnant et S un sceau. La barre verticale se lit « sachant que ». Pour P(S sachant G), gardons les gagnants et laissons de côté les quatre-vingts autres.',
            'G は当たり、S は印です。縦棒は「右側の条件が分かっているとき」と読みます。P(S｜G) なら当たりだけを集め、残りの 80 通は外します。',
          ),
          formula: 'P(S\\mid G)=16/20',
        },
        {
          heading: t('Check the rest too', 'Examiner aussi les autres', '残りも調べる'),
          body: t(
            'Eight of the eighty ordinary envelopes also have seals. A seal is a useful clue because it is more common among winners. But it cannot guarantee a prize.',
            'Huit des quatre-vingts autres enveloppes ont aussi un sceau. Le sceau est un indice utile car il est plus fréquent chez les gagnantes. Il ne garantit pourtant aucun prix.',
            'はずれの 80 枚にも封印のあるものが 8 枚あります。印は当たりに多いので役に立ちますが、当たりを保証はしません。',
          ),
          formula: 'P(S\\mid \\neg G)=8/80',
        },
      ],
    },
    {
      id: 'conditional',
      title: t('Read a clue backwards', 'Inverser la question', '条件を逆に読む'),
      references: ['GCD'],
      expression: '{16/20,16/(16+8)}',
      steps: [
        {
          heading: t('You see the seal', 'Le sceau est visible', '印が見えたら'),
          body: t(
            'Among the 20 winners, 16 carry a seal. Now turn the question around. If all you see is a seal, how likely is a win? Start with the sealed envelopes, including the eight ordinary ones. Set the unmarked envelopes aside.',
            'Sur les 20 gagnants, 16 portent un sceau. Inversons la question. Si on ne voit qu’un sceau, quelle est la chance de gagner ? Gardons toutes les enveloppes scellées, dont les huit ordinaires, et écartons les autres.',
            '当たり 20 通のうち 16 通に印があります。今度は逆に、印があることだけが分かるとき、当たる確率はどれくらいでしょう。外れの 8 通も含めて印のある封筒を集め、印のない封筒を外します。',
          ),
        },
        {
          heading: t('A smaller world', 'Un univers plus petit', '小さくなった世界'),
          body: t(
            'Gather the 24 remaining envelopes. They are still equally likely. Sixteen contain tickets and eight do not. The answer is sixteen out of 24, or two thirds.',
            'Rassemblons les 24 enveloppes restantes. Elles sont toujours équiprobables. Seize gagnent et huit perdent. La réponse vaut seize sur 24, soit deux tiers.',
            '残る 24 枚を集めます。どれも同じ確率です。当たりは 16 枚、はずれは 8 枚。答えは 24 分の 16、つまり 3 分の 2 です。',
          ),
          formula: 'P(G\\mid S)=\\frac{16}{24}=\\frac23',
        },
        {
          heading: t(
            'Same overlap, different totals',
            'Même intersection, totaux différents',
            '重なりは同じ、分母が違う',
          ),
          body: t(
            'Both questions count the same sixteen envelopes. The condition after the vertical bar tells us which group to divide by. Among winners we divide by 20. Among sealed envelopes we divide by 24.',
            'Les deux questions comptent les mêmes seize enveloppes. La condition après la barre indique le diviseur. Parmi les gagnantes on divise par 20. Parmi les marquées par 24.',
            'どちらの問いも数えているのは同じ 16 枚です。縦線の後の条件が何で割るかを決めます。当たりの中なら 20、印の中なら 24 で割ります。',
          ),
          formula: '\\tfrac{16}{20}\\ne\\tfrac{16}{24}',
        },
      ],
    },
    {
      id: 'prior',
      title: t('When the prize is rarer', 'Quand le prix se raréfie', '当たりが少なくなると'),
      references: ['N'],
      expression: '{(4/5*1/10)/(4/5*1/10+1/10*9/10),N[8/17,6]}',
      steps: [
        {
          heading: t('Start with fewer prizes', 'Moins de prix au départ', '当たりが少ない場合'),
          body: t(
            'When 20 envelopes in 100 win, a seal means a two-thirds chance of winning. What if only ten win? Keep the sealing rates at 80% for winners and 10% for the rest. This marks eight of the ten winners and nine of the ninety ordinary envelopes.',
            'Avec 20 gagnants sur 100, un sceau donne deux chances sur trois de gagner. Et avec seulement dix gagnants ? Gardons les taux de 80 % chez les gagnants et 10 % chez les autres. On marque huit gagnants sur dix et neuf enveloppes ordinaires sur quatre-vingt-dix.',
            '100 通中 20 通が当たりなら、印があると当たる確率は ⅔ でした。当たりが 10 通ならどうでしょう。印の割合は当たりで 80%、外れで 10% のままです。当たり 10 通のうち 8 通、外れ 90 通のうち 9 通に印が付きます。',
          ),
        },
        {
          heading: t('Now count again', 'Refaire le compte', 'もう一度数える'),
          body: t(
            'Seventeen envelopes have seals. Only eight win. A seal still raises the chance of winning from 10% to about 47%, but even with this clue losing is slightly more likely.',
            'Dix-sept enveloppes ont un sceau. Seules huit gagnent. L’indice porte la chance de gagner de 10 % à environ 47 %. Perdre reste légèrement plus probable.',
            '印のある 17 枚のうち当たりは 8 枚。印を見ると当選確率は 10% から約 47% に上がりますが、それでもはずれの方が少し多いのです。',
          ),
          formula: 'P(G\\mid S)=\\frac8{8+9}',
        },
        {
          heading: t('Bayes’ rule', 'La formule de Bayes', 'ベイズの定理'),
          body: t(
            'The prior is our chance before seeing the seal. Multiply it by the chance of a seal given a win. This counts the overlap as a fraction of all envelopes. Divide by the fraction with seals to get the updated chance, called the posterior.',
            'La probabilité initiale est celle d’avant l’indice. Multipliez-la par la probabilité du sceau chez les gagnantes pour obtenir la part commune. Divisez par la part marquée pour obtenir la probabilité a posteriori.',
            '印を見る前の確率を事前確率と呼びます。それに当たりの中で印がある割合を掛けると、全体のうち両方を満たす割合になります。印のある割合で割ると、更新した確率、事後確率が得られます。',
          ),
          note: t(
            'There are two ways to see a seal. Their probabilities are 0.8 × 0.1 = 0.08 and 0.1 × 0.9 = 0.09. Adding gives P(S) = 0.17, the denominator in the rule.',
            'Deux chemins mènent au sceau. Leurs probabilités valent 0,8 × 0,1 = 0,08 et 0,1 × 0,9 = 0,09. Leur somme P(S) = 0,17 est le dénominateur.',
            '印を見る経路は二つ。確率は 0.8 × 0.1 = 0.08 と 0.1 × 0.9 = 0.09 です。足した P(S) = 0.17 が式の分母です。',
          ),
          formula: 'P(G\\mid S)=\\frac{P(S\\mid G)\\,P(G)}{P(S)}',
        },
      ],
    },
  ],
} satisfies Course
