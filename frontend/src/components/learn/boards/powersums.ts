import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'powersums',
  title: t('How many cubes in a pyramid?', 'Combien de cubes dans une pyramide ?', 'ピラミッドの積み木は何個？'),
  subtitle: t(
    'Stack square floors. Then discover why two special families of polynomials can count a hundred floors in one jump.',
    'Empilez des étages carrés. Découvrez comment deux familles de polynômes permettent de compter cent étages d’un coup.',
    '正方形の段を重ね、2 種類の多項式で 100 段分を一度に数える仕組みを探ります。',
  ),
  lessons: [
    {
      id: 'floors',
      title: t('Count one floor at a time', 'Compter étage par étage', '一段ずつ数える'),
      references: ['Expand'],
      expression: '{1^2+2^2+3^2+4^2,4*5*9/6,100*101*201/6,Expand[x*(x+1)*(2*x+1)/6]}',
      steps: [
        {
          heading: t('Square trays', 'Des plateaux carrés', '正方形のトレー'),
          body: t(
            'Fill four square trays with cubes. A tray three cubes wide has three rows of three, so it takes nine cubes. Write that as 3². A tray of width k always takes k².',
            'Remplissons quatre plateaux carrés de cubes. Sur celui de largeur trois, trois rangées de trois font neuf cubes. On écrit 3². Un plateau de largeur k contient toujours k² cubes.',
            '正方形のトレー 4 枚に積み木を並べます。横に 3 個置けるトレーなら 3 列で 9 個。これを 3² と書きます。横に k 個なら全部で k² 個です。',
          ),
          formula: '1^2=1,\\quad 2^2=4,\\quad 3^2=9,\\quad 4^2=16',
          animated: true,
        },
        {
          heading: t('Stack from broad to narrow', 'De la base au sommet', '広い段から積む'),
          body: t(
            'Place the tray of sixteen at the base. Slide the nine on top, then the four and finally one. The count stays the same even though some cubes disappear from view. There are thirty in all.',
            'Posons les seize cubes à la base. Ajoutons les neuf, puis les quatre, puis le dernier. Certains sont cachés mais le compte ne change pas. Il y en a trente en tout.',
            '16 個を土台にして、その上に 9 個、4 個、最後に 1 個を重ねます。見えなくなる積み木があっても総数は変わらず、全部で 30 個です。',
          ),
          formula: 'S(4)=1+4+9+16=30',
          animated: true,
        },
        {
          heading: t('Read the jumps', 'Lire les écarts', '増えた分を読む'),
          body: t(
            'Record the total after one, two, three and four floors. The jump from 14 to 30 is the last square, 16. To count a much taller pyramid we need a formula whose jump at every new floor is exactly that square. The letter S stands for the running total. Going from k − 1 to k adds only the new base tray.',
            'Notons le total après un, deux, trois et quatre étages. Le saut de 14 à 30 donne le dernier carré, 16. Pour une pyramide très haute, cherchons une formule dont chaque saut donne exactement le nouveau carré. La lettre S représente le total cumulé. En passant de k − 1 à k, on ajoute seulement le nouveau plateau de base.',
            '1 段から 4 段までの合計を順に書きます。14 から 30 への増分は最後の正方形の 16 個です。高いピラミッドを数えるため、毎回の増分がちょうど新しい段の個数になる式を探します。S は累計です。k − 1 段から k 段になるときに増えるのは新しい底の一皿だけです。',
          ),
          formula: 'S(k)-S(k-1)=k^2,\\qquad S(0)=0',
          note: t(
            'The notebook compares direct addition with a shortcut for 4 and 100 floors. Native Int::power_sum accepts an integer endpoint and exponent.',
            'Le carnet compare l’addition au raccourci pour 4 et 100 étages. Dans puremp, Int::power_sum accepte une borne entière et un exposant.',
            'ノートでは 4 段の足し算を近道と比べ、100 段も計算します。puremp の Int::power_sum は整数の終点と指数を受け取ります。',
          ),
        },
      ],
    },
    {
      id: 'difference',
      title: t('Build a polynomial that counts', 'Construire un polynôme qui compte', '数えるための多項式を作る'),
      references: ['Expand', 'D'],
      expression:
        '{Expand[(x+1)^3-x^3],Expand[(x+1)^3-3/2*(x+1)^2+(x+1)/2-(x^3-3/2*x^2+x/2)],D[x^3-3/2*x^2+x/2,x]}',
      steps: [
        {
          heading: t('Grow a cube by one', 'Agrandir un cube d’une unité', '立方体を一回り大きく'),
          body: t(
            'A counting formula for the pyramid must grow by x² when we add a tray of width x. A cube suggests a way to make that jump. Try the jump from x³ to (x + 1)³. The new shell has three square faces of x² cubes, three strips of x and one corner. With x = 2 that adds 12 + 6 + 1 = 19. The square we want is in there, three times.',
            'La formule de la pyramide doit augmenter de x² à chaque nouveau plateau de largeur x. Un cube suggère comment produire ce saut. Essayons le saut de x³ à (x + 1)³. La nouvelle couche a trois faces de x² cubes, trois bandes de x et un coin. Pour x = 2, cela ajoute 12 + 6 + 1 = 19 cubes. Notre carré s’y retrouve trois fois.',
            'ピラミッドの合計を表す式は、幅 x の皿を足すと x² 増えるはずです。この増え方を立方体から作ります。x³ から (x + 1)³ への増分を調べます。新しい層は x² 個の面が 3 枚、x 個の辺が 3 本、角が 1 個です。x = 2 なら 12 + 6 + 1 = 19 個。欲しい正方形が 3 枚含まれています。',
          ),
          formula: '(x+1)^3-x^3=3x^2+3x+1',
          animated: true,
        },
        {
          heading: t('Remove the strips and corner', 'Retirer les bandes et le coin', '辺と角を取り除く'),
          body: t(
            'The unwanted pieces are 3x + 1. A square grows by 2x + 1 when its side increases by one. Subtracting one and a half times that growth removes 3x + 1½. Restore the extra half by adding half the growth of x. The resulting formula is the third Bernoulli polynomial.',
            'Les morceaux en trop valent 3x + 1. Un carré gagne 2x + 1 quand son côté augmente de un. En retranchant une fois et demie ce gain, on retire 3x + 1,5. Rendons la moitié en trop grâce à la moitié du saut de x. On obtient le troisième polynôme de Bernoulli.',
            '余分なのは 3x + 1。正方形の一辺を 1 増やすと面積は 2x + 1 増えます。その 1.5 倍を引くと 3x + 1.5 が消えます。余分に引いた 0.5 を x の増加分の半分で戻します。こうして 3 次のベルヌーイ多項式が得られます。',
          ),
          formula: 'B_3(x)=x^3-\\tfrac32x^2+\\tfrac12x',
          note: t(
            'Its jump is 3x². The coefficients come from Bernoulli numbers B₀ = 1, B₁ = −½, B₂ = ⅙ and B₃ = 0 multiplied by the binomial row 1,3,3,1.',
            'Son saut vaut 3x². Les coefficients viennent des nombres de Bernoulli B₀ = 1, B₁ = −½, B₂ = ⅙ et B₃ = 0 multipliés par la ligne binomiale 1,3,3,1.',
            '増分は 3x² です。係数はベルヌーイ数 B₀ = 1、B₁ = −½、B₂ = ⅙、B₃ = 0 に二項係数 1、3、3、1 を掛けて得られます。',
          ),
        },
        {
          heading: t('Keep only the ends', 'Ne garder que les extrémités', '両端だけ残す'),
          body: t(
            'Add the four jumps from B₃(1) to B₃(5). Every middle value appears once with a plus and once with a minus. Divide the remaining 90 by three to recover 30 cubes. The same cancellation turns a hundred squares into one computation.',
            'Additionnons les quatre sauts de B₃(1) à B₃(5). Chaque valeur intermédiaire apparaît une fois en plus et une fois en moins. Divisons les 90 restants par trois pour retrouver 30 cubes. La même annulation réduit cent carrés à un calcul.',
            'B₃(1) から B₃(5) までの 4 回の増分を足します。途中の値は正と負で 1 回ずつ出て消えます。残る 90 を 3 で割れば 30 個です。100 個の平方数も同じ仕組みで一度に足せます。',
          ),
          formula: 'S(n)=\\frac{B_3(n+1)-B_3(1)}3=\\frac{n(n+1)(2n+1)}6',
          animated: true,
          note: t(
            'For powers k > 0 the jump of Bₖ₊₁ is (k + 1)xᵏ. Native Rational::bernoulli_numbers returns the exact row and Poly::bernoulli builds a reusable polynomial.',
            'Pour k > 0, le saut de Bₖ₊₁ vaut (k + 1)xᵏ. Rational::bernoulli_numbers donne la suite exacte et Poly::bernoulli construit un polynôme réutilisable.',
            'k > 0 なら Bₖ₊₁ の増分は (k + 1)xᵏ です。Rational::bernoulli_numbers は正確な数列を、Poly::bernoulli は繰り返し使える多項式を返します。',
          ),
        },
      ],
    },
    {
      id: 'alternate',
      title: t('What if the signs alternate?', 'Et si les signes alternent ?', '符号が交互なら？'),
      references: ['Expand'],
      expression: '{Expand[(x+1)^2-(x+1)+x^2-x],1^2-2^2+3^2-4^2,4*((1/2)^2-1/2),16*((1/2)^4-2*(1/2)^3+1/2)}',
      steps: [
        {
          heading: t('Two teams of builders', 'Deux équipes de bâtisseurs', '二つのチーム'),
          body: t(
            'We counted all thirty cubes by adding square trays. Now divide the work between two teams. Mint supplies the first and third trays, coral the second and fourth. Subtract coral’s supply from mint’s by alternating plus and minus. The negative total means coral supplied ten more.',
            'Les plateaux carrés donnaient trente cubes en tout. Répartissons le travail. L’équipe verte fournit les plateaux un et trois, l’équipe corail les plateaux deux et quatre. Alternons plus et moins pour retirer la part corail de la part verte. Le total négatif dit que l’équipe corail a fourni dix cubes de plus.',
            '正方形の皿を足して合計 30 個と分かりました。今度は二組で分担します。緑組は 1 段目と 3 段目、赤組は 2 段目と 4 段目。プラスとマイナスを交互にして緑から赤の分を引きます。結果が負なので赤組の方が 10 個多く運びました。',
          ),
          formula: '1^2-2^2+3^2-4^2=10-20=-10',
        },
        {
          heading: t('Make neighbours add', 'Additionner les voisins', '隣の値を足し合わせる'),
          body: t(
            'With alternating signs, neighbours cancel if each square is written as a sum of two pieces. The second Euler polynomial E₂(x) = x² − x does the job. At x = 3, its values 6 and 12 add to twice the square 9. Watch the interior terms cancel.',
            'Avec les signes alternés, les voisins s’annulent si chaque carré est écrit comme somme de deux morceaux. Le polynôme d’Euler E₂(x) = x² − x convient. Pour x = 3, les valeurs 6 et 12 donnent deux fois le carré 9. Les termes intérieurs s’annulent.',
            '符号が交互のときは、各平方数を二つの値の和にすると途中が消えます。オイラー多項式 E₂(x) = x² − x を使いましょう。x = 3 なら 6 と 12 の和が 9 の 2 倍。内側の項が消える様子が見えます。',
          ),
          formula: 'E_2(x)+E_2(x+1)=2x^2',
          animated: true,
          note: t(
            'The first square contributes E₂(1) + E₂(2) to twice our total. The next contributes −E₂(2) − E₂(3). The two copies of E₂(2) disappear. Only E₂(1) − E₂(5) = −20 survives after four trays.',
            'Le premier carré apporte E₂(1) + E₂(2) au double du total, le suivant −E₂(2) − E₂(3). Les deux E₂(2) s’annulent. Après quatre plateaux il reste E₂(1) − E₂(5) = −20.',
            '合計の 2 倍を考えると、最初の平方は E₂(1) + E₂(2)、次は −E₂(2) − E₂(3) です。二つの E₂(2) が消え、4 段のあとには E₂(1) − E₂(5) = −20 だけが残ります。',
          ),
        },
        {
          heading: t('Read an Euler number', 'Lire un nombre d’Euler', 'オイラー数を読む'),
          body: t(
            'The curve for E₂ is symmetric around the halfway point. There it dips to −¼. Signed Euler numbers are defined by reading the degree n polynomial at ½ and multiplying by 2ⁿ. This gives −1 at degree two and 5 at degree four.',
            'La courbe de E₂ est symétrique autour du milieu. Elle y descend à −¼. Pour les nombres d’Euler signés, on évalue le polynôme de degré n en ½ et on multiplie par 2ⁿ. On obtient −1 au degré deux et 5 au degré quatre.',
            'E₂ の曲線は真ん中で左右対称になり、そこで −¼ まで下がります。符号付きオイラー数は n 次多項式の ½ での値を 2ⁿ 倍したものです。2 次では −1、4 次では 5 になります。',
          ),
          formula: 'E_n=2^n E_n(1/2),\\quad E_2=4(-1/4)=-1',
          note: t(
            'In puremp, Int::euler_number and Rational::euler_polynomial distinguish these two uses of E. Both polynomial families satisfy Pₙ′ = nPₙ₋₁.',
            'Dans puremp, Int::euler_number et Rational::euler_polynomial distinguent ces deux usages de E. Les deux familles vérifient Pₙ′ = nPₙ₋₁.',
            'puremp は Int::euler_number と Rational::euler_polynomial で二つの E を区別します。どちらの多項式族も Pₙ′ = nPₙ₋₁ を満たします。',
          ),
        },
      ],
    },
  ],
} satisfies Course
