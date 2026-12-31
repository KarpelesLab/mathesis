import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'modular',
  title: t('Modular forms from counting', 'Du comptage aux formes modulaires', '数え上げからモジュラー形式へ'),
  subtitle: t(
    'What links a pile of four coins to a symmetry of infinite series?',
    'Quel lien entre quatre pièces et une symétrie des séries infinies ?',
    '硬貨 4 枚と無限級数の対称性はどうつながるのでしょうか。',
  ),
  lessons: [
    {
      id: 'partitions',
      title: t('Sort coins into piles', 'Répartir les pièces en piles', '硬貨を山に分ける'),
      references: ['QExpansion'],
      expression: 'QExpansion["Partitions",8]',
      steps: [
        {
          heading: t('Count the arrangements', 'Compter les répartitions', '分け方を数える'),
          body: t(
            'Split four identical coins into piles. Put the tallest first so exchanging two piles does not count twice. One pile of four, two possible pairs, three piles or four singles. These five choices are the partitions of four.',
            'Répartissons quatre pièces identiques. Rangeons les piles par hauteur décroissante pour éviter les doublons. Une pile de quatre, deux façons de faire deux piles, puis trois piles ou quatre pièces séparées. Ce sont les cinq partitions de quatre.',
            '同じ硬貨 4 枚をいくつかの山に分けます。高い順に並べれば、入れ替えを二重に数えずに済みます。一山、二山が 2 通り、三山、四山の計 5 通り。これが 4 の分割です。',
          ),
        },
        {
          heading: t('Let powers track the total', 'Suivre le total avec des puissances', '指数で合計を記録する'),
          body: t(
            'Give a pile of height n the label qⁿ. Combine piles by multiplying labels. The exponents add just as the coins do. All five arrangements land on q⁴, giving that term a coefficient of five.',
            'Donnons à une pile de hauteur n l’étiquette qⁿ. En multipliant les étiquettes, les exposants s’ajoutent comme les pièces. Les cinq répartitions donnent q⁴, avec un coefficient total de cinq.',
            '高さ n の山に qⁿ の印をつけます。印を掛け合わせると、硬貨の枚数と同じように指数が足されます。5 通りとも q⁴ になり、この項の係数は 5 です。',
          ),
          formula: 'q^2q^1q^1=q^4',
        },
        {
          heading: t('One choice per height', 'Un choix par hauteur', '高さごとに個数を選ぶ'),
          body: t(
            'For height two, choose zero, one, two or more piles. That gives the row 1 + q² + q⁴ + …. Multiply one such row for every height. The result records every partition, including one way to partition zero.',
            'Pour la hauteur deux, choisissons zéro, une, deux piles ou davantage. On obtient 1 + q² + q⁴ + …. Multiplions une telle série par hauteur. Le produit contient toutes les partitions, y compris celle de zéro.',
            '高さ 2 の山を 0 個、1 個、2 個と選ぶと 1 + q² + q⁴ + … です。高さごとにこの列を作って掛けると、0 の分割 1 通りを含めて全分割を記録できます。',
          ),
          formula: 'P(q)=\\prod_{n\\ge1}(1-q^n)^{-1}',
        },
      ],
    },
    {
      id: 'delta',
      title: t('Turn the product inside out', 'Retourner le produit', '積を裏返す'),
      references: ['QExpansion', 'RamanujanTauList'],
      expression: '{QExpansion["Delta",6],RamanujanTauList[6]}',
      steps: [
        {
          heading: t('Allow signs', 'Faire intervenir des signes', '符号をつける'),
          body: t(
            'Take the reciprocal of the partition series, raise it to the 24th power and multiply by q. This particular combination is the modular discriminant Δ. The choices now carry signs and can cancel.',
            'Prenons l’inverse de la série des partitions, élevons-le à la puissance 24 puis multiplions par q. Cette combinaison précise est le discriminant modulaire Δ. Les choix portent des signes et peuvent s’annuler.',
            '分割の級数の逆数を取って 24 乗し、q を掛けます。この特別な組み合わせがモジュラー判別式 Δ です。負号が入るので打ち消しも起こります。',
          ),
          formula: '\\Delta(q)=q\\prod_{n\\ge1}(1-q^n)^{24}',
        },
        {
          heading: t('Find the first numbers', 'Trouver les premiers nombres', '初めの係数を計算する'),
          body: t(
            'The outside q supplies the first power. To reach q² take −q from one of 24 copies. To reach q³ take two such choices or one −q². The net coefficient is 276 − 24 = 252. The coefficient of qⁿ is Ramanujan’s τ(n).',
            'Le q extérieur fournit la première puissance. Pour q², prenons −q dans une des 24 copies. Pour q³, prenons deux de ces choix ou un seul −q². Le bilan donne 276 − 24 = 252. Le coefficient de qⁿ est la fonction τ de Ramanujan.',
            '外の q が 1 次を作ります。q² には 24 個のうち 1 個から −q を選びます。q³ にはその選択を二つ、または −q² を一つ選びます。差は 276 − 24 = 252。qⁿ の係数がラマヌジャンの τ(n) です。',
          ),
          formula: '\\Delta=q-24q^2+252q^3+\\cdots',
        },
        {
          heading: t('A symmetry behind the 24', 'Une symétrie derrière le 24', '24 の背後にある対称性'),
          body: t(
            'Let z be a point above the real line and q = exp(2πiz). Adding one to z turns q once around, changing nothing. A deeper identity relates z and −1/z. The factor z¹² gives Δ its weight twelve. These two transformation laws are central to modular forms.',
            'Prenons z au-dessus de l’axe réel et q = exp(2πiz). Ajouter un à z fait tourner q d’un tour complet. Une identité plus profonde relie z et −1/z. Le facteur z¹² donne à Δ son poids douze. Ces deux lois de transformation sont au cœur des formes modulaires.',
            '実軸より上の点 z に対し q = exp(2πiz) とします。z に 1 を足すと q が一周して戻ります。さらに z と −1/z を結ぶ恒等式があり、係数 z¹² が Δ の重さ 12 を与えます。この二つの変換則がモジュラー形式の中心にあります。',
          ),
          formula: '\\Delta(-1/z)=z^{12}\\Delta(z)',
        },
      ],
    },
    {
      id: 'hecke',
      title: t('A machine for coefficients', 'Une machine à coefficients', '係数を変換する演算'),
      references: ['HeckeMatrix', 'RamanujanTau', 'DiscriminantL'],
      expression: '{HeckeMatrix[12,2],RamanujanTau[2],RamanujanTau[3],RamanujanTau[6],DiscriminantL[6]}',
      steps: [
        {
          heading: t('Pick every other term', 'Prendre un terme sur deux', '一つおきに取り出す'),
          body: t(
            'The Hecke operator T₂ takes every second coefficient. At even output positions it adds a correction, 2¹¹ times the coefficient at half the index. At odd positions we can read the new row directly.',
            'L’opérateur de Hecke T₂ prend un coefficient sur deux. Aux positions paires de la sortie il ajoute une correction, 2¹¹ fois le coefficient d’indice moitié. Aux positions impaires la lecture est directe.',
            'ヘッケ作用素 T₂ は係数を一つおきに取ります。出力の番号が偶数なら、その半分の番号の係数の 2¹¹ 倍を足します。奇数のときはそのまま読めます。',
          ),
          formula: 'b_n=a_{2n}+2^{11}a_{n/2},\\quad a_{1/2}=a_{3/2}=\\cdots=0',
        },
        {
          heading: t('The row comes back scaled', 'La rangée revient multipliée', '定数倍になって戻る'),
          body: t(
            'For Δ, the first three outputs are −24, 576 and −6048. Each is −24 times the original entry. In weight twelve the space of level-one forms vanishing at the cusp has just this one basis direction. The Hecke operator preserves it, so the scale factor holds throughout.',
            'Pour Δ les premières sorties sont −24, 576 et −6048. Chacune vaut −24 fois l’entrée initiale. En poids douze et niveau un, les formes qui s’annulent à la pointe forment une droite. L’opérateur de Hecke la préserve, donc le même facteur s’applique partout.',
            'Δ の最初の出力は −24、576、−6048。どれも初めの係数の −24 倍です。レベル 1、重さ 12 で尖点で消える形式の空間は 1 次元です。ヘッケ作用素はこの空間を保つので、全項で同じ倍率になります。',
          ),
          formula: 'T_2\\Delta=-24\\Delta',
        },
        {
          heading: t('Read a product from a symmetry', 'Lire un produit dans la symétrie', '対称性から積を読む'),
          body: t(
            'At the odd index three there is no correction. This proves τ(6) = τ(2)τ(3). The corresponding relation holds for coprime indices. It lets the series built from τ(n)/nˢ split into Euler factors where it converges absolutely. The notebook also evaluates its continuation at six.',
            'À l’indice impair trois, aucune correction. On obtient τ(6) = τ(2)τ(3). La relation se généralise aux indices premiers entre eux. La série des τ(n)/nˢ admet ainsi un produit eulérien dans sa région de convergence absolue. Le carnet évalue aussi son prolongement en six.',
            '番号 3 は奇数なので補正がなく、τ(6) = τ(2)τ(3) です。互いに素な番号では同じ積の関係が成立します。したがって τ(n)/nˢ の級数は絶対収束する範囲でオイラー積に分かれます。ノートでは解析接続した 6 での値も求めます。',
          ),
          formula: '\\tau(6)=(-24)\\times252=-6048',
        },
      ],
    },
  ],
} satisfies Course
