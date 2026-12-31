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
            'Split four identical coins into piles. Write the tallest first so swapping piles never counts twice. The possibilities are 4, 3 + 1, 2 + 2, 2 + 1 + 1 and 1 + 1 + 1 + 1. These five ways to break up four are its partitions.',
            'Répartissons quatre pièces identiques en piles. Inscrivons la plus haute en premier pour ne pas compter les échanges. On obtient 4, 3 + 1, 2 + 2, 2 + 1 + 1 et 1 + 1 + 1 + 1. Ces cinq décompositions sont les partitions de quatre.',
            '同じ硬貨 4 枚を山に分けます。山を入れ替えても重複しないように高い順に書きます。4、3 + 1、2 + 2、2 + 1 + 1、1 + 1 + 1 + 1 の五通り。これが 4 の分割です。',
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
          note: t(
            'For example, selecting q² in the height-two row means one pile of two. Selecting q⁴ in that row means two such piles.',
            'Dans la ligne des piles de hauteur deux, choisir q² prend une pile de deux. Choisir q⁴ dans cette ligne en prend deux.',
            '高さ 2 の列で q² を選ぶと 2 枚の山を一つ、q⁴ を選ぶと 2 枚の山を二つ取ります。',
          ),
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
            'The row 1 + qⁿ + q²ⁿ + … counted piles of height n. Multiply it by 1 − qⁿ and everything after the first 1 cancels. Do this at every height to invert the partition series. Take 24 copies of the inverse and multiply by q. The resulting series is called the modular discriminant Δ.',
            'La ligne 1 + qⁿ + q²ⁿ + … comptait les piles de hauteur n. En la multipliant par 1 − qⁿ, tout s’annule après le premier 1. Faisons cela pour chaque hauteur afin d’inverser la série des partitions. Prenons 24 copies de l’inverse et multiplions par q. On obtient le discriminant modulaire Δ.',
            '高さ n の山を数えた列 1 + qⁿ + q²ⁿ + … に 1 − qⁿ を掛けると最初の 1 以外が消えます。すべての高さに適用すると分割の級数の逆数です。逆数を 24 個掛けてさらに q を掛けた級数がモジュラー判別式 Δ です。',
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
          note: t(
            'There are 24 choices for the first copy and 23 for the next. Divide by two because swapping them makes the same pair. That gives 276.',
            'On a 24 choix pour la première copie et 23 pour la suivante. En divisant par deux pour oublier l’ordre, on obtient 276 paires.',
            '最初は 24 通り、次は 23 通り。順序を入れ替えても同じ組なので 2 で割り、276 通りになります。',
          ),
        },
        {
          heading: t('A symmetry behind the 24', 'Une symétrie derrière le 24', '24 の背後にある対称性'),
          body: t(
            'Let z be a point above the real line and q = exp(2πiz). Adding one to z turns q once around, changing nothing. A deeper identity relates z and −1/z. The factor z¹² gives Δ its weight twelve. These two transformation laws are central to modular forms.',
            'Prenons z au-dessus de l’axe réel et q = exp(2πiz). Ajouter un à z fait tourner q d’un tour complet. Une identité plus profonde relie z et −1/z. Le facteur z¹² donne à Δ son poids douze. Ces deux lois de transformation sont au cœur des formes modulaires.',
            '実軸より上の点 z に対し q = exp(2πiz) とします。z に 1 を足すと q が一周して戻ります。さらに z と −1/z を結ぶ恒等式があり、係数 z¹² が Δ の重さ 12 を与えます。この二つの変換則がモジュラー形式の中心にあります。',
          ),
          formula: '\\Delta(-1/z)=z^{12}\\Delta(z)',
          note: t(
            'For instance, z = 2i is sent to i/2. The two values of Δ differ by the factor (2i)¹² = 4096. Weight tells us the exponent of that scale factor.',
            'Par exemple, z = 2i est envoyé sur i/2. Les valeurs de Δ diffèrent du facteur (2i)¹² = 4096. Le poids indique l’exposant de ce facteur.',
            '例えば z = 2i は i/2 に移ります。Δ の値は (2i)¹² = 4096 倍になります。重さとはこの倍率に現れる指数です。',
          ),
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
            'Write the coefficients of Δ as a row starting 1, −24, 252. Could a rule linking distant entries predict the rest? The Hecke operator T₂ takes every second coefficient. At even output positions it adds a correction, 2¹¹ times the coefficient at half the index. At odd positions we can read the new row directly.',
            'Écrivons les coefficients de Δ en ligne, en commençant par 1, −24, 252. Une règle reliant des termes éloignés permet-elle de prévoir la suite ? L’opérateur de Hecke T₂ prend un coefficient sur deux. Aux positions paires de la sortie il ajoute une correction, 2¹¹ fois le coefficient d’indice moitié. Aux positions impaires la lecture est directe.',
            'Δ の係数を 1、−24、252 と並べます。離れた項を結ぶ規則で先を予測できるでしょうか。ヘッケ作用素 T₂ は係数を一つおきに取ります。出力の番号が偶数なら、その半分の番号の係数の 2¹¹ 倍を足します。奇数のときはそのまま読めます。',
          ),
          formula: 'b_n=a_{2n}+2^{11}a_{n/2},\\quad a_{1/2}=a_{3/2}=\\cdots=0',
        },
        {
          heading: t('The row comes back scaled', 'La rangée revient multipliée', '定数倍になって戻る'),
          body: t(
            'The first three outputs are −24, 576 and −6048. Each is −24 times the original entry. Why must it continue? Δ has no constant term. Under the full modular symmetries, every weight-twelve form with this property is a multiple of Δ. The Hecke operation preserves those conditions, so the first output determines the scale.',
            'Les trois premiers résultats sont −24, 576 et −6048, soit −24 fois les valeurs initiales. Pourquoi cela continue-t-il ? Δ n’a pas de terme constant. Avec toutes les symétries modulaires, toute forme de poids douze ayant cette propriété est multiple de Δ. L’opération de Hecke conserve ces conditions. Le premier terme fixe donc le facteur.',
            '最初の三つは −24、576、−6048 で、元の −24 倍です。なぜ続くのでしょう。Δ には定数項がありません。すべてのモジュラー対称性を満たす重さ 12 の形式で定数項のないものは Δ の定数倍です。ヘッケ作用で条件は保たれるので最初の値で倍率が決まります。',
          ),
          formula: 'T_2\\Delta=-24\\Delta',
          note: t(
            'Read the last column of the notebook matrix. The zero rules out a constant term and −24 is the multiplier of Δ.',
            'Lisons la dernière colonne de la matrice du carnet. Le zéro exclut un terme constant et −24 donne le facteur de Δ.',
            'ノートの行列の最終列を読みます。0 は定数項がないこと、−24 は Δ の倍率を表します。',
          ),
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
