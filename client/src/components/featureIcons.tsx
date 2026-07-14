import { Icon, IC } from './Icon'

/** Maps an amenity label / highlight key / rating-category key to a real icon id. */
function slugFor(name: string): string {
  const n = name.toLowerCase()
  if (n.includes('cleaning product')) return IC.sprayBottle
  if (n.includes('hairdryer') || n.includes('hair dryer')) return IC.hairdryer
  if (n.includes('shampoo') || n.includes('shower gel')) return IC.toiletryBottle
  if (n.includes('hot water')) return IC.sink
  if (n.includes('washing machine')) return IC.washer
  if (n.includes('hanger')) return IC.hanger
  if (n.includes('bed linen')) return IC.bedLinen
  if (n.includes('room-darkening') || n.includes('blinds')) return IC.blinds
  if (n === 'iron') return IC.iron
  if (n.includes('clothes storage')) return IC.wardrobe
  if (n.includes('cot')) return IC.cot
  if (n === 'tv') return IC.tv
  if (n.includes('freezer') || n.includes('fridge')) return IC.fridge
  if (n.includes('microwave')) return IC.microwave
  if (n.includes('crockery') || n.includes('cutlery')) return IC.cutlery
  if (n.includes('kettle')) return IC.kettle
  if (n.includes('coffee')) return IC.coffeeMaker
  if (n.includes('wine')) return IC.wineGlass
  if (n.includes('toaster')) return IC.toaster
  if (n.includes('blender')) return IC.blender
  if (n.includes('cooker')) return IC.cooker
  if (n.includes('cooking basics')) return IC.kitchen
  if (n.includes('private entrance')) return IC.door
  if (n.includes('outdoor dining')) return IC.outdoorDining
  if (n.includes('patio') || n.includes('balcony')) return IC.patioFlower
  if (n.includes('long-term') || n.includes('long term')) return IC.calendar
  if (n.includes('cleaning available')) return IC.sprayBottle
  if (n.includes('air condition')) return IC.airConditioning
  if (n.includes('ceiling fan')) return IC.cool
  if (n.includes('kitchen')) return IC.kitchen
  if (n.includes('wifi')) return IC.wifi
  if (n.includes('workspace')) return IC.workspace
  if (n.includes('parking')) return IC.parking
  if (n.includes('pool')) return IC.pool
  if (n.includes('hot tub') || n === 'hottub') return IC.hotTub
  if (n.includes('gym')) return IC.gym
  if (n.includes('pet')) return IC.pets
  if (n.includes('camera')) return IC.camera
  if (n.includes('monoxide') || n.includes('carbon')) return IC.coAlarm
  if (n.includes('smoke')) return IC.smokeAlarm
  if (n.includes('clean')) return IC.cleanliness
  if (n.includes('accuracy')) return IC.accuracy
  if (n.includes('communication')) return IC.communication
  if (n.includes('location')) return IC.location
  if (n.includes('value')) return IC.value
  if (n.includes('outdoor')) return IC.outdoor
  if (n.includes('cool')) return IC.cool
  if (n.includes('selfcheckin') || n.includes('self check')) return IC.selfCheckin
  if (n.includes('check')) return IC.key // "Check-in" rating category
  return IC.star
}

export function FeatureIcon({ name, size = 24, className = '' }: { name: string; size?: number; className?: string }) {
  return <Icon id={slugFor(name)} size={size} className={className} />
}
