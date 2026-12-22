'use client'

import { AlertOctagon, ArrowDownUp, Coins, Link2 } from 'lucide-react'
import { ButtonLink, Feature, Note, PageHero, Section } from '@/components/site/blocks'
import { docs } from '@/lib/site'

export default function ShieldingPage() {
  return (
    <>
      <PageHero
        eyebrow="Planned"
        title="Asset shielding"
        actions={
          <>
            <ButtonLink href="/whitepaper#8-the-bridge">Read the design</ButtonLink>
            <ButtonLink href={docs.roadmap} variant="outline">
              Status and roadmap
            </ButtonLink>
          </>
        }
      >
        Bringing tokens from EVM chains, such as Ethereum, onto QRDX where post-quantum keys secure them, and back again.
      </PageHero>

      <Section>
        <div className="mx-auto max-w-3xl">
          <Note title="Not available yet" tone="warn">
            Shielding is the whitepaper's bridge (§8). The node implements it, but it carries no assets on testnet and mainnet has not launched, so nothing on this page can be used today. It brings tokens from EVM chains; the Bitcoin and Solana bridges of earlier versions are not built. Be suspicious of anyone offering to shield your assets now.
          </Note>
        </div>
      </Section>

      <section className="border-y bg-card/30">
        <Section title="The design" intro="From the QRDX whitepaper, v3.5. Details may change before it ships.">
          <div className="grid gap-4 md:grid-cols-2">
            <Feature icon={Link2} title="Lock on the origin chain">
              A token is locked in the bridge's lockbox contract on its own chain. Validators holding two thirds of the stake attest the deposit, each from its own node of that chain, or anyone proves it against a head they attested.
            </Feature>
            <Feature icon={Coins} title="Mint a native token">
              The shielded asset is a native QRDX token minted by an authority no key controls, once per deposit and within daily and total limits: held by a post-quantum account, tradable on the exchange.
            </Feature>
            <Feature icon={ArrowDownUp} title="Redeem">
              Burning the shielded token records a withdrawal, and a custodian multisig releases the original from the lockbox. A deposit QRDX will never mint is refunded.
            </Feature>
            <Feature icon={AlertOctagon} title="The Doomsday protocol">
              If a canary key on a bridged chain is spent, proof that ECDSA is broken, or governance declares it, ECDSA stops counting on QRDX and the bridge stops minting and withdrawing. Accounts act through the post-quantum successors they named beforehand.
            </Feature>
          </div>
        </Section>
      </section>

      <Section title="What you can do today">
        <div className="mx-auto max-w-3xl text-center text-muted-foreground">
          <p>Hold and trade native QRDX tokens with a post-quantum key on testnet: the account and the exchange that shielded assets will use already run.</p>
          <div className="mt-6 flex justify-center gap-3">
            <ButtonLink href="/get-started">Get started</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  )
}
