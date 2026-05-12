export interface Bubble {
  id: string
  label: string
  emoji: string
  activeClass: string
  borderClass: string
  textClass: string
  checkBorder: string
  checkColor: string
  flag?: string
}

export interface DroppedBubble extends Bubble {
  uid: string
}
