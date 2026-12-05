---
hide:
  - footer
description: A guide to the elements we use, mainly for contributors
---

# Page Resources

Hey there! When designing a page, it is sometimes useful to know **what** elements you can use and **how** you can use them. That is the purpose of this page, and below this text you will be able to find a list of elements so you have an easier time navigating this.

## Page Content

- [Admonitions](#admonitions)
  - [*Admonition Variants*](#admonition-variants)
- [Content Tabs](#content-tabs)
- [Entity Info Boxes](#entity-info-boxes)


This list may be expanded during the development of the Wiki and when people like you, people who contribute to our Wiki, request new Elements to make their work easier and more expressive! Feel free to suggest changes or new elements to our Wiki Maintainers :>

# Admonitions

Admonitions can be used to catch the eye of the viewer (as in the person viewing the page) and to display short, important content that needs to be said. A perfect example of this is the WIP Admonition used to tell the viewer that this page is not finished. *(example below)*

!!! pagewip "WIP Page"
    **This page is marked as Work In Progress, meaning that changes may happen to this page every once in a while and that content may not be final.**

The resource we use to host this Wiki already has some predefined Adomonitions, but we arent going to use all of them. For this purpose, we are providing you with a list below that shows you how to use the Admonitions and what types there are!

=== "WIP Admonition"
    This Admonition is used to signal that a page is still Work In Progress and that content may change.
    ```
      !!! pagewip "WIP Page"
        **This page is marked as Work In Progress, meaning that changes may happen to this page every once in a while and that content may not be final.**
    ```
    !!! pagewip "WIP Page"
        **This page is marked as Work In Progress, meaning that changes may happen to this page every once in a while and that content may not be final.**

=== "Info Admonition"
    This Admonition is used to point out some important side information about the article the viewer is reading.
    ```
      !!! info "Fun Fact"
        **I really like cats**
    ```
    !!! info "Fun Fact"
        **I really like cats**

## Admonition Variants

Admonitions have a few variants that change how they behave. For the purpose of explaining the variants, we will be using the info admonition.

### Admonitions with no title

In order to create an admonition with no title, leave the "<name>" field after the admonition variant empty.
```
  !!! info ""
      **I really like cats**
```
!!! info ""
    **I really like cats**

### Collapsible Admonitions

Sometimes, you want an Admonition to already be collapsed or to be collapsible so it isnt taking up as much space for the viewer. There are two types to this: Admonitions that are already collapsed and Admonitions that are open but can then be collapsed.

**Here a collapsed Admonition**

```
  ??? info "Fun Fact"
      **I really like cats**
```
??? info "Fun Fact"
    **I really like cats**

**Here an Admonition that can be collapsed**

```
  ???+ info "Fun Fact"
      **I really like cats**
```
???+ info "Fun Fact"
    **I really like cats**

## Content Tabs

Content tabs allow you to have a little window on a page with tabs that the viewer can switch between. An example for this is the showcase of the Admonition types in which we have used content tabs to allow you to select what you want to view.

```
  === "Hey you should click me"
      Thanks for clicking me

  === "Do you perhaps like cats?"
      Wow omg youre so cool!!! >w<

  === "Or do you like dogs?"
      Youre cool too :>
```
=== "Hey you should click me"
    Thanks for clicking me

=== "Do you perhaps like cats?"
    Wow omg youre so cool!!! >w<

=== "Or do you like dogs?"
    Youre cool too :>

## Entity Info Boxes

Entity Info Boxes are one of the more complicated elements since they require **css** files to work properly. By default, Entity Info Boxes are white, this is to signal that they are missing their own theme and that it needs to be provided with its own theme or use an already existing theme. 

Entity Info Boxes can be used to give a quick overview over an Entity in the game (you have probably seen this in many other wikis aswell). The HTML for an Entity Info Box will be provided below along with an example.

``` html
<aside class="character-infobox">

  <h2 class="infobox-title">Meow meow mrrp</h2>

  <img
    class="infobox-image"
    src="../assets/site_internal/please_stop.png"
    alt="Blaster please stop and release me already please"
  >

  <div class="infobox-description">
    "I'll get thigh highs - gamerscreech"
  </div>

  <div class="infobox-section">
    <strong>Main Info</strong>
  </div>

  <table class="infobox-table">
    <tr>
      <th>Appearance</th>
      <td>Fluffy fox moth thing</td>
    </tr>
    <tr>
      <th>Class</th>
      <td>Subject - Hostile</td>
    </tr>
    <tr>
      <th>Enemy Rating</th>
      <td>67 - Very Adorable</td>
    </tr>
    <tr>
      <th>Date of corruption</th>
      <td>Unknown</td>
    </tr>
  </table>

  <div class="infobox-section">
    <strong>Attributes</strong>
  </div>

  <table class="infobox-table">
    <tr>
      <th>Behavior</th>
      <td>Dumbass flies into a lightbulb. Stupid mof.</td>
    </tr>
  </table>

</aside>
```

**And here is the Entity Info Box that this will create**

<aside 
  class="character-infobox",
  style="float: none"
>

  <h2 class="infobox-title">Meow meow mrrp</h2>

  <img
    class="infobox-image"
    src="../assets/site_internal/please_stop.png"
    alt="Blaster please stop and release me already please"
  >

  <div class="infobox-description">
    "I'll get thigh highs - gamerscreech"
  </div>

  <div class="infobox-section">
    <strong>Main Info</strong>
  </div>

  <table class="infobox-table">
    <tr>
      <th>Appearance</th>
      <td>Fluffy fox moth thing</td>
    </tr>
    <tr>
      <th>Class</th>
      <td>Subject - Hostile</td>
    </tr>
    <tr>
      <th>Enemy Rating</th>
      <td>67 - Very Adorable</td>
    </tr>
    <tr>
      <th>Date of corruption</th>
      <td>Unknown</td>
    </tr>
  </table>

  <div class="infobox-section">
    <strong>Attributes</strong>
  </div>

  <table class="infobox-table">
    <tr>
      <th>Behavior</th>
      <td>Dumbass flies into a lightbulb. Stupid mof.</td>
    </tr>
  </table>
</aside>

You have reached the bottom of this page. [Click me](#page-resources) if you want to go back up!