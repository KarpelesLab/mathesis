import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'convolution',
  title: t('Where does an echo land?', 'Où tombe un écho ?', 'こだまはどこに届く？'),
  subtitle: t(
    'Turn one pulse into a trail of sound and see how Fourier transforms separate its frequencies.',
    'Transformez une impulsion en traînée sonore et séparez ses fréquences par la transformée de Fourier.',
    '一つの音の余韻を追い、フーリエ変換で周波数を分けます。',
  ),
  lessons: [
    {
      id: 'pulse',
      title: t('Send one pulse', 'Envoyer une impulsion', '音を一つ送る'),
      references: ['ListConvolve'],
      expression: 'ListConvolve[{1,0,0},{1,1/2}]',
      steps: [
        {
          heading: t('A clap in a tunnel', 'Un claquement dans un tunnel', 'トンネルで手をたたく'),
          body: t(
            'Divide time into equal beats. A clap of strength one arrives now. Leave the next two beats silent. Each column is a measurement of the incoming signal.',
            'Découpez le temps en temps égaux. Un claquement de force un arrive, suivi de deux silences. Chaque colonne mesure le signal entrant.',
            '時間を等しい拍に区切ります。最初に強さ 1 の音が届き、次の二拍は無音です。各列が入力信号の測定値です。',
          ),
          formula: 'x=(1,0,0)',
        },
        {
          heading: t('Take the longer route', 'Prendre un détour', '遠回りの道'),
          body: t(
            'Part of the sound comes straight to us. A reflection travels farther. In this model it lands one beat later with half the strength. These two arrivals form the impulse response.',
            'Une partie du son arrive directement. Un reflet parcourt plus de chemin. Dans ce modèle il arrive un temps plus tard à demi-intensité. Ces arrivées forment la réponse impulsionnelle.',
            '直接届く音と、反射して遠回りする音があります。このモデルでは反射音は一拍遅れ、強さは半分です。この二つの到着がインパルス応答です。',
          ),
          formula: 'h=(1,\\tfrac12)',
          animated: true,
        },
        {
          heading: t('Reserve room for the tail', 'Prévoir la fin de l’écho', '余韻の場所を残す'),
          body: t(
            'Even a clap on the third beat would still echo on the fourth. Three input slots and two response slots need four output slots. Silence counts too.',
            'Un claquement au troisième temps résonnerait au quatrième. Trois cases d’entrée et deux de réponse donnent quatre cases de sortie, silences compris.',
            '三拍目に音があれば四拍目にも反射音が届きます。入力三枠と応答二枠なら出力は四枠。無音も数えます。',
          ),
          formula: '3+2-1=4',
        },
      ],
    },
    {
      id: 'overlap',
      title: t('Which arrivals coincide?', 'Quelles arrivées coïncident ?', 'どの音が重なる？'),
      references: ['ListConvolve', 'Part'],
      expression: 'ListConvolve[{1,2,1},{1,1/2}]',
      steps: [
        {
          heading: t('Stamp a copy at each beat', 'Une copie à chaque temps', '拍ごとに複製する'),
          body: t(
            'Now send three pulses of strengths 1, 2 and 1. Each makes its own copy of the response, scaled by its strength and shifted to its starting beat.',
            'Envoyez trois impulsions de forces 1, 2 et 1. Chacune crée sa réponse, multipliée par sa force et décalée à son instant de départ.',
            '今度は強さ 1、2、1 の三つの音を送ります。それぞれの応答を音の大きさに合わせて伸ばし、出発した拍までずらします。',
          ),
          formula: 'x=(1,2,1)',
          animated: true,
        },
        {
          heading: t('Collect one column', 'Lire une colonne', '一列を読む'),
          body: t(
            'On the second beat the first reflection meets the second direct pulse. Add half to two. On the third beat, the stronger reflection and the last direct pulse both contribute one.',
            'Au deuxième temps, le premier reflet rencontre le deuxième son direct. Ajoutez un demi à deux. Au troisième temps, le reflet plus fort et le dernier son direct apportent un chacun.',
            '二拍目には最初の反射音と二番目の直接音が届き、2 に半分を足します。三拍目は強い反射音と最後の直接音がそれぞれ 1 です。',
          ),
          formula: 'y_1=\\tfrac12+2,\\quad y_2=1+1',
        },
        {
          heading: t('Read every column', 'Lire toutes les colonnes', '全ての列を読む'),
          body: t(
            'Repeat for every arrival time n. A pulse sent at k has travelled for n − k beats. Summing all the products gives linear convolution. Outside the lists we use zero.',
            'Répétez pour chaque instant n. Une impulsion émise à k a voyagé n − k temps. La somme de ces produits donne la convolution linéaire. Hors des listes on utilise zéro.',
            '時刻 n に届く音を集めます。時刻 k の音は n − k 拍かかっています。積を足すと線形畳み込みになります。リストの外は 0 とします。',
          ),
          formula: 'y_n=\\sum_k x_k\\,h_{n-k}',
        },
      ],
    },
    {
      id: 'frequency',
      title: t('Why do frequencies help?', 'Pourquoi passer aux fréquences ?', '周波数で見る理由'),
      references: ['Fourier', 'InverseFourier', 'ListConvolve'],
      expression: '{Fourier[{1,2,1,0}],Fourier[{1,1/2,0,0}],InverseFourier[{6,-1-2*I,0,-1+2*I}]}',
      steps: [
        {
          heading: t('Make a circular clock safe', 'Préparer le cadran', '一周しても重ならないように'),
          body: t(
            'A four-point Fourier transform treats four beats as a repeating clock. Pad both lists to four with zeros so the last echo stays inside one turn. With only three slots that echo would wrap to the first beat.',
            'La transformée à quatre points rend les quatre temps périodiques. Complétez les listes par des zéros jusqu’à quatre pour garder le dernier écho dans le tour. À trois cases il reviendrait au début.',
            '四点フーリエ変換は四拍で繰り返す時計として扱います。両方のリストを 0 で四枠まで埋めると最後の反射音も一周に収まります。三枠だけでは先頭に重なります。',
          ),
          formula: 'x=(1,2,1,0),\\quad h=(1,\\tfrac12,0,0)',
        },
        {
          heading: t('One delay, one rotation', 'Un retard, une rotation', '遅れは回転になる'),
          body: t(
            'In frequency slot 1, each beat of delay rotates an arrow clockwise by a quarter turn. The direct sound contributes 1, the reflection −i/2. Multiply the input arrow −2i by their sum. Each frequency can be treated separately.',
            'À la fréquence 1, un temps de retard tourne la flèche d’un quart de tour horaire. Le son direct apporte 1, le reflet −i/2. Multipliez la flèche d’entrée −2i par leur somme. Chaque fréquence se traite séparément.',
            '周波数番号 1 では一拍遅れると矢印が時計回りに 90° 回ります。直接音は 1、反射音は −i/2。入力の矢印 −2i にその和を掛けます。各周波数は独立に扱えます。',
          ),
          formula: '(-2i)(1-i/2)=-1-2i',
        },
        {
          heading: t('Bring back the beats', 'Retrouver les temps', '拍に戻す'),
          body: t(
            'Multiply the four pairs of frequency values. The inverse transform combines the results and divides by four. The same four column totals return. For long lists the fast Fourier transform can save many multiplications.',
            'Multipliez les quatre paires de fréquences. La transformée inverse combine les résultats et divise par quatre. On retrouve les sommes des colonnes. Pour de longues listes, la transformée rapide économise de nombreux produits.',
            '四組の周波数成分を掛け、逆変換で合成して 4 で割ります。列ごとの和が再現されます。長い列なら高速フーリエ変換で掛け算を大幅に減らせます。',
          ),
          formula: 'y=(1,\\tfrac52,2,\\tfrac12)',
        },
      ],
    },
  ],
} satisfies Course
