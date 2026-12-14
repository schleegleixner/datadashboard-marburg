'use client'

import React from 'react'
import Background from '@/components/Layout/Background'
import Container from '@/components/Layout/Container'
import LinkComponent from '@/components/Layout/Navbar/LinkComponent'
import { cx } from 'class-variance-authority'
import { ActionFieldsIconMap } from '@/mapping/dimensionMapping'
import { useMemo } from 'react'
import { BackgroundVariant } from '@/utils/variants/BackgroundVariants'
import { PageMappingType } from '@schleegleixner/react-statamic-api'
import Spinner from '@/components/Elements/Spinner'

function getFieldIcon(field: string) {
  return (
    ActionFieldsIconMap[field as keyof typeof ActionFieldsIconMap] || undefined
  )
}

interface ExtendedLinkProps {
  active?: boolean
  field: string
  slug: string
  link: string
  title: string
}

export default function DimensionFilter({
  sitemap,
  current_page_data,
  onChange,
}: {
  sitemap: PageMappingType[]
  current_page_data: PageMappingType
  onChange: (page_slug: string | null) => void
}) {
  const fieldLinks = useMemo<ExtendedLinkProps[] | null>(() => {
    if (!current_page_data || !sitemap) {
      return null
    }

    const action_dimension = current_page_data.content.action_dimension

    // filter the sitemap, only allow pages of the same action dimension that have an action field
    return sitemap
      .filter(
        page =>
          page.content.action_dimension === action_dimension &&
          page.content.action_field,
      )
      .map(page => {
        const active = page.slug === current_page_data.slug

        return {
          slug: page.slug,
          link: active ? `${page.parent.full_url}` : `${page.full_url}`,
          title: page.title,
          active: active,
          field: page.content.action_field,
        }
      })
  }, [sitemap, current_page_data])

  if (!fieldLinks) {
    return <Spinner className="mx-auto" />
  }

  return (
    <>
      {fieldLinks.length > 0 && (
        <Background
          light
          variant={
            current_page_data.content.action_dimension as BackgroundVariant
          }
        >
          <Container variant="compact">
            <div className="flex flex-col gap-4 md:gap-8">
              <div className="flex w-full flex-col gap-x-8 gap-y-2 md:flex-row">
                {fieldLinks.map(l => (
                  <LinkComponent
                    icon={getFieldIcon(l.field as string)}
                    IconClass={'h-6 md:h-8'}
                    key={l.title}
                    link={l.link}
                    LinkClass={cx(
                      'grow self-stretch',
                      l.active && 'active',
                    )}
                    onClick={() => onChange(l.active ? null : l.slug)}
                    preventDefault
                    size={'filter_fields'}
                    title={l.title}
                    variant={current_page_data.content.action_dimension}
                    whiteBackground={true}
                  />
                ))}
              </div>
            </div>
          </Container>
        </Background>
      )}
    </>
  )
}
