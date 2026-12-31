import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'bridges',
  title: t('Exact numbers between programs', 'Des nombres exacts entre logiciels', 'プログラム間で数を正確に渡す'),
  subtitle: t(
    'Follow a single unit as it crosses a precision limit, a file and a language boundary.',
    'Suivez une unité au-delà d’une limite de précision, dans un fichier et d’un langage à l’autre.',
    'わずか 1 の差を、精度の壁、ファイル、言語の境界を越えて追いかけます。',
  ),
  lessons: [
    {
      id: 'capacity',
      title: t('Where did the last unit go?', 'Où est passée la dernière unité ?', '最後の 1 はどこへ？'),
      references: ['IntegerBytes', 'BitShiftLeft'],
      expression: '{IntegerBytes[255,"BigEndian",False],IntegerBytes[256,"BigEndian",False]}',
      steps: [
        {
          heading: t('Eight places for a number', 'Huit cases pour un nombre', '数を入れる八つの枠'),
          body: t(
            'A row of eight lights can store 256 patterns. With all lights off we mean zero. With every light on, the largest unsigned value is 255.',
            'Huit lampes offrent 256 configurations. Toutes éteintes, elles représentent zéro. Toutes allumées, elles donnent le maximum non signé, 255.',
            '明かり八つでは 256 通りを表せます。全部消えていれば 0、全部つくと符号なしの最大値 255 です。',
          ),
          note: t(
            'Unsigned means none of the lights is reserved for a minus sign. Starting on the right, they count 1, 2, 4, 8 and successive doubles up to 128.',
            'Sans signe veut dire qu’aucune lampe n’est réservée au signe moins. Depuis la droite, les valeurs 1, 2, 4, 8 continuent à doubler jusqu’à 128.',
            '符号なしなら負号のために使うランプはありません。右から 1、2、4、8 と倍にして、最後は 128 です。',
          ),
          formula: '\\sum_{k=0}^7 2^k=255',
        },
        {
          heading: t('Give the carry a home', 'Une place pour la retenue', '繰り上がりの行き先'),
          body: t(
            'Add one. The carry runs through every occupied slot. We need another slot on the left. With arbitrary-precision integers storage can grow as needed, within available memory.',
            'Ajoutez un. La retenue traverse toutes les cases occupées. Il faut une place à gauche. Pour les entiers de précision arbitraire, le stockage grandit dans la limite de la mémoire disponible.',
            '1 を足すと、繰り上がりは全ての桁を通ります。左にもう一桁必要です。任意精度整数ではメモリの範囲で必要なだけ保存領域を増やせます。',
          ),
          formula: '255+1=2^8',
          animated: true,
        },
        {
          heading: t('Storage and a front door', 'Mémoire et interface', '記憶領域と入り口'),
          body: t(
            'A growing integer needs somewhere to put its extra digits. In puremp the alloc option lets a program request more memory. The default setup also includes Rust’s standard library, std, and a calculator called cli that runs in a terminal. Try adding two fractions. Both the calculator and the notebook keep the answer exact.',
            'Un entier qui grandit a besoin de place pour ses nouveaux chiffres. Dans puremp, l’option alloc permet de demander de la mémoire. Par défaut, on dispose aussi de la bibliothèque standard de Rust, std, et d’une calculatrice en ligne de commande, cli. Pour cette somme de fractions, la calculatrice et le carnet gardent le résultat exact.',
            '大きくなる整数には、新しい桁を置く場所が必要です。puremp の alloc は必要なメモリを追加で確保する機能です。標準の構成には Rust の標準ライブラリ std と端末で使える計算機 cli も含まれます。分数を二つ足すと、計算機でもノートでも正確な結果が得られます。',
          ),
          formula: '\\frac13+\\frac16=\\frac12',
        },
      ],
    },
    {
      id: 'transport',
      title: t(
        'How can a file change a number?',
        'Un fichier peut-il changer un nombre ?',
        'ファイルを介すと数が変わる？',
      ),
      references: ['MachineNumber', 'BaseForm'],
      expression: '{2^53+1,MachineNumber[2^53+1,64],BaseForm[2^53+1,10]}',
      steps: [
        {
          heading: t('Two neighbouring integers', 'Deux entiers voisins', '隣り合う整数'),
          body: t(
            'A program may store every digit of an integer and still lose one when it opens a file. Try 2⁵³ and the very next integer. Some readers convert every number to binary64, a floating-point format that keeps 53 significant binary digits. Will there be room for that last 1?',
            'Un programme peut conserver tous les chiffres d’un entier et en perdre un à la lecture d’un fichier. Prenons 2⁵³ et l’entier suivant. Certains lecteurs convertissent tous les nombres en binary64, un format à virgule flottante qui conserve 53 chiffres binaires significatifs. Y aura-t-il de la place pour le dernier 1 ?',
            '整数をすべての桁まで保存できても、ファイルを読むときに 1 桁失うことがあります。2⁵³ とその次の整数を考えます。すべての数を有効 53 桁の 2 進浮動小数点形式 binary64 に変換する読み手もいます。最後の 1 は収まるでしょうか。',
          ),
          formula: '9007199254740993-9007199254740992=1',
        },
        {
          heading: t('The gap collapses', 'L’écart disparaît', '差が消える'),
          body: t(
            'In binary, 2⁵³ is a 1 followed by 53 zeros. Keeping 53 digits leaves the units place out, so the next larger value is two away. The integer between them is a tie. The lower value ends in 0 in the last retained place, so rounding ties to even selects it.',
            'En binaire, 2⁵³ s’écrit avec un 1 et 53 zéros. Avec 53 chiffres on perd les unités, donc la valeur suivante est deux unités plus loin. L’entier du milieu tombe à égalité. La valeur inférieure finit par 0 au dernier rang conservé, l’arrondi au pair la choisit.',
            '2 進法の 2⁵³ は 1 の後に 0 が 53 個並びます。53 桁だけ残すと一の位が入らないので、次に表せる数は 2 だけ先です。その間の整数はちょうど中間。残した最後の桁が 0 になるのは小さい方なので、偶数丸めではそちらを選びます。',
          ),
          formula: '\\operatorname{fl}(2^{53}+1)=2^{53}',
          animated: true,
        },
        {
          heading: t('Write digits as text', 'Écrire les chiffres en texte', '文字列で送る'),
          body: t(
            'For scalar integers the puremp serde adapter writes a string. Quotes tell a JSON reader to keep the digits. Restore them directly into an integer and the unit survives. Converting to a float first would already lose it.',
            'Pour les entiers, l’adaptateur serde de puremp écrit une chaîne. Les guillemets demandent au lecteur JSON de conserver les chiffres. Relisez directement un entier pour conserver l’unité. Passer d’abord par un flottant la perdrait.',
            '整数には puremp の serde が文字列を使います。引用符で JSON 読み取り側に桁を残すよう伝え、直接整数に戻せば 1 の差は保たれます。先に浮動小数点数にすると差が失われます。',
          ),
          formula: '\\texttt{"9007199254740993"}',
        },
      ],
    },
    {
      id: 'contract',
      title: t('What must both sides agree on?', 'Que faut-il convenir ?', '双方の取り決め'),
      references: ['FromIntegerBytes', 'FromWireBytes', 'WireBytes'],
      expression:
        '{FromIntegerBytes[{1,0}],FromIntegerBytes[{1,0},"LittleEndian"],FromWireBytes[WireBytes[2^53+1]]-(2^53)}',
      steps: [
        {
          heading: t('Give bytes a meaning', 'Donner un sens aux octets', 'バイトの意味を決める'),
          body: t(
            'Text preserves the order of the written digits. What if we send two bytes, 1 then 0? One byte counts units, the other groups of 256. If the groups come first we get 256. If the units come first we get 1. The two programs must agree which order to use.',
            'Le texte préserve l’ordre des chiffres écrits. Et si on envoie deux octets, 1 puis 0 ? L’un compte les unités, l’autre les groupes de 256. Avec les groupes en tête on obtient 256. Avec les unités en tête on obtient 1. Les deux programmes doivent convenir d’un ordre.',
            '文字列なら数字の並びを保てます。1、0 の順に 2 バイト送る場合はどうでしょう。一方は一の位、もう一方は 256 の束の数です。束が先なら 256、単位が先なら 1。二つのプログラムで順番を決めておく必要があります。',
          ),
          formula: '(01\\ 00)_{\\rm BE}=256,\\qquad(01\\ 00)_{\\rm LE}=1',
        },
        {
          heading: t('Choose the bridge', 'Choisir une interface', '接続方法を選ぶ'),
          body: t(
            'Within Rust, num-traits supplies shared operations such as zero and one. Across languages, the ffi feature supplies a C interface. Programs can also exchange typed wire messages. Each boundary needs an explicit rule for converting the number.',
            'En Rust, num-traits fournit des opérations communes comme zéro et un. Entre langages, ffi offre une interface C. On peut aussi échanger des messages wire typés. Chaque passage exige une règle de conversion explicite.',
            'Rust 内では num-traits がゼロや一など共通の操作を提供します。言語間では ffi で C のインターフェースを使えます。型付き wire メッセージでの交換もできます。どこでどう数を変換するかが大切です。',
          ),
        },
        {
          heading: t('Test a round trip', 'Vérifier un aller-retour', '往復させて試す'),
          body: t(
            'Encode and decode the troublesome integer. Subtract the original power of two. A remainder of one proves that this trip preserved the low bit. Test zero, signs and size boundaries too. This is a practical interoperability check.',
            'Encodez et décodez notre entier puis retranchez la puissance de deux. Le reste de un prouve que ce trajet a gardé le bit faible. Testez aussi zéro, les signes et les limites de taille pour vérifier la compatibilité.',
            '問題の整数を符号化して復号し、元の 2 のべき乗を引きます。1 が残れば、この往復で最下位ビットが保たれたことが分かります。ゼロ、符号、桁の境界でも互換性を試せます。',
          ),
          formula: 'D(E(2^{53}+1))-2^{53}=1',
        },
      ],
    },
  ],
} satisfies Course
