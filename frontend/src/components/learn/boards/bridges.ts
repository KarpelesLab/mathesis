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
            'In puremp, alloc supplies growable storage even without the full standard library. The default feature set also brings in std and the cli calculator. Its input 1/3 + 1/6 and the notebook agree exactly.',
            'Dans puremp, alloc fournit le stockage extensible même sans bibliothèque standard complète. Les options par défaut ajoutent std et la calculatrice cli. Elle donne le même résultat exact que le carnet pour 1/3 + 1/6.',
            'puremp の alloc では標準ライブラリ一式がなくても領域を拡張できます。既定では std と計算機 cli も有効です。1/3 + 1/6 の結果はノートと厳密に一致します。',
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
            'Take 2⁵³ and the next integer. They differ only in the final digit. A program might read a numeric field into a binary64 floating-point number. What happens to the gap?',
            'Prenez 2⁵³ et l’entier suivant. Seul le dernier chiffre change. Un logiciel peut lire un champ numérique en virgule flottante binary64. Que devient cet écart ?',
            '2⁵³ とその次の整数を考えます。違うのは末尾の数字だけです。プログラムが数値欄を binary64 浮動小数点数として読むと、差はどうなるでしょう。',
          ),
          formula: '9007199254740993-9007199254740992=1',
        },
        {
          heading: t('The gap collapses', 'L’écart disparaît', '差が消える'),
          body: t(
            'At 2⁵³ the spacing to the next larger binary64 value is two. The middle integer falls exactly halfway. Rounding ties to even sends it to the lower point, so two distinct inputs now look identical.',
            'À 2⁵³, le flottant binary64 suivant est deux unités plus loin. L’entier du milieu est à égalité. L’arrondi au pair le renvoie vers la gauche, confondant deux entrées distinctes.',
            '2⁵³ から次に大きな binary64 までの間隔は 2 です。中間の整数は偶数丸めで下の点に移り、違う二つの入力が同じになります。',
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
            'Read two bytes, 1 then 0. Putting the most significant byte first gives 256. Putting the least significant first gives 1. Bytes carry a value only after we agree on the order and type.',
            'Lisez deux octets, 1 puis 0. Mettre le poids fort en premier donne 256. Mettre le poids faible en premier donne 1. L’ordre et le type font partie de la convention.',
            '1、0 と並ぶ二バイトを読みます。上位が先なら 256、下位が先なら 1。順序と型の取り決めがあって値が決まります。',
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
