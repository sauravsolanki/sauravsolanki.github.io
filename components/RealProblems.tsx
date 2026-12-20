import Image from './Image'
import Link from './Link'

const status = [
  {
    platform: 'Android',
    note: 'On my bike: navigation with the phone locked, offline maps, and starting with the ignition.',
  },
  {
    platform: 'iPhone',
    note: 'Navigation works against a simulated dash. Next step: a real ride.',
  },
]

export default function RealProblems() {
  return (
    <section>
      <h2 className="section-title">Real problems, solved myself</h2>
      <p className="mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
        I’m a problem solver first. With modern AI, one person can take a problem from everyday life
        all the way to a working product, so I keep building my own. One started on my motorcycle,
        the other with a question any shopkeeper in India would recognise.
      </p>
      <Image
        src="/static/images/dash-bike.png"
        alt="Six views of the bike’s round screen: a route map, a turn banner, a trip stop, a break reminder, a fuel warning and a friend riding behind"
        width={1674}
        height={672}
        className="mt-8 w-full rounded-lg"
      />
      <h3 className="mt-8 text-xl font-semibold tracking-tight">
        Dash, an Android and iPhone app for my bike
      </h3>
      <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
        I ride a Royal Enfield Guerrilla 450. I wanted to follow a map with my phone locked in my
        pocket, keep it when the signal goes, and be told when to stop for fuel or a break. So I
        built an app that draws all of it on the bike’s own round screen.
      </p>
      <p className="mt-3 max-w-2xl font-medium">
        I test it on my own rides. When I missed a turn and it didn’t help, I rebuilt rerouting.
        When the connection dropped mid-ride, I taught it to reconnect.
      </p>
      <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {status.map(({ platform, note }) => (
          <div key={platform}>
            <dt className="font-semibold">{platform}</dt>
            <dd className="mt-1 text-gray-600 dark:text-gray-300">{note}</dd>
          </div>
        ))}
      </dl>
      <Link href="/blog/building-dash" className="text-link mt-6 inline-block">
        Read how I built it
      </Link>

      <div className="mt-14 border-t border-gray-200 pt-10 dark:border-gray-800">
        <p className="text-2xl font-semibold tracking-tight text-primary-500">
          “Bhai, 9W LED kitne ka hai?”
        </p>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          “Brother, how much is the 9W LED?”
        </p>
        <h3 className="mt-6 text-xl font-semibold tracking-tight">
          Munim, an assistant for dealers who ask the way people talk
        </h3>
        <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
          Dealers ask manufacturers about products and prices in Hinglish, with misspelt names and
          half-remembered codes. Munim takes the question by text or voice, looks it up in the
          catalogue, and answers. If a product isn’t there, it is built to say so and never guess.
        </p>
        <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
          I wrote the test conversations first, then built the agent to pass them. It reaches the
          catalogue only through read-only MCP tools, so it can’t change a price.
        </p>
        <p className="mt-3 max-w-2xl font-medium">
          It’s a working prototype on sample data. WhatsApp, where dealers already are, comes next.
        </p>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          LangChain, FastMCP, FastAPI, Postgres, speech to text
        </p>
      </div>
    </section>
  )
}
